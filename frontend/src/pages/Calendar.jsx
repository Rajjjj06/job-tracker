import { useState, useMemo, useEffect } from 'react';
import { Calendar as BigCalendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import { Card } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Clock } from 'lucide-react';

const localizer = momentLocalizer(moment);

export default function Calendar() {
  const { jobs } = useJobs();
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showDialog, setShowDialog] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [jobs]);

  const fetchEvents = async () => {
    if (!user) {
      setEvents([]);
      return;
    }

    try {
      // Filter jobs with interview status and interview_date
      const interviewJobs = jobs.filter(
        (job) => job.status === 'interview' && job.interview_date
      );
      
      // Create calendar events from interview jobs using moment for consistency
      const jobEvents = interviewJobs.map((job) => {
        const interviewDate = job.interview_date;
        
        // Parse date and time to create a proper Date object in LOCAL timezone
        // This is critical for month view to show events on the correct day
        // Format: YYYY-MM-DD for date, HH:mm for time
        let startDate;
        let endDate;
        let allDay = false;
        
        if (typeof interviewDate === 'string' && interviewDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
          // Parse date components manually to avoid timezone issues
          const [year, month, day] = interviewDate.split('-').map(Number);
          
          if (job.interview_time) {
            // Parse time components
            const [hours, minutes] = job.interview_time.split(':').map(Number);
            
            // Create moment in local timezone explicitly
            // Using moment constructor with object to ensure local timezone
            const dateMoment = moment({
              year,
              month: month - 1, // moment months are 0-indexed
              date: day,
              hour: hours || 0,
              minute: minutes || 0,
              second: 0,
              millisecond: 0
            });
            
            if (!dateMoment.isValid()) {
              console.warn('Invalid date/time for job:', job.id, interviewDate, job.interview_time);
              return null;
            }
            
            // Convert to Date object - this preserves local time
            startDate = dateMoment.toDate();
            endDate = moment(startDate).add(1, 'hour').toDate();
          } else {
            // All-day event - use start and end of day in local timezone
            const dateMoment = moment({
              year,
              month: month - 1,
              date: day,
              hour: 0,
              minute: 0,
              second: 0,
              millisecond: 0
            });
            
            if (!dateMoment.isValid()) {
              console.warn('Invalid date for job:', job.id, interviewDate);
              return null;
            }
            
            startDate = dateMoment.startOf('day').toDate();
            endDate = dateMoment.endOf('day').toDate();
            allDay = true;
          }
        } else {
          // Fallback parsing - parse as local time
          const dateMoment = moment(interviewDate);
          if (!dateMoment.isValid()) {
            console.warn('Invalid date for job:', job.id, interviewDate);
            return null;
          }
          
          if (job.interview_time) {
            const [hours, minutes] = job.interview_time.split(':').map(Number);
            dateMoment.hour(hours || 0).minute(minutes || 0).second(0).millisecond(0);
            startDate = dateMoment.toDate();
            endDate = moment(startDate).add(1, 'hour').toDate();
          } else {
            startDate = dateMoment.startOf('day').toDate();
            endDate = dateMoment.endOf('day').toDate();
            allDay = true;
          }
        }
        
        // Verify the date is correct - log for debugging
        const verifyMoment = moment(startDate);
        console.log(`Event for ${job.company}:`, {
          originalDate: interviewDate,
          originalTime: job.interview_time,
          parsedYear: verifyMoment.year(),
          parsedMonth: verifyMoment.month() + 1, // Display as 1-12
          parsedDay: verifyMoment.date(),
          parsedHour: verifyMoment.hour(),
          parsedMinute: verifyMoment.minute(),
          isoString: startDate.toISOString(),
          localString: verifyMoment.format('YYYY-MM-DD HH:mm'),
          allDay,
        });
        
        // Format title - show company name and time if available
        const timeStr = job.interview_time 
          ? ` - ${format(startDate, 'h:mm a')}` 
          : '';
        const title = `Interview: ${job.company}${timeStr}`;
        
        return {
          id: `job-${job.id}`,
          title,
          start: startDate,
          end: endDate,
          allDay: allDay,
          resource: job,
          type: 'interview',
          job,
        };
      }).filter(Boolean);

      console.log('Interview jobs found:', interviewJobs.length);
      console.log('Events created:', jobEvents.length);
      console.log('Events data:', jobEvents);
      setEvents(jobEvents);
    } catch (error) {
      console.error('Error fetching events:', error);
      setEvents([]);
    }
  };

  const eventStyleGetter = (event, start, end, isSelected) => {
    let backgroundColor = '#3b82f6';

    if (event.type === 'interview') {
      backgroundColor = '#eab308';
    } else if (event.type === 'follow-up') {
      backgroundColor = '#22c55e';
    }

    return {
      style: {
        backgroundColor,
        borderRadius: '4px',
        opacity: 1,
        color: 'white',
        border: 'none',
        display: 'block',
        padding: '4px 8px',
        fontSize: '13px',
        cursor: 'pointer',
        minHeight: '24px',
        lineHeight: '1.4',
        fontWeight: '500',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      },
    };
  };

  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    setShowDialog(true);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold">Calendar</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Track your interviews and important dates
        </p>
      </div>

      <Card className="p-3 sm:p-6">
        <div className="h-[400px] sm:h-[500px] lg:h-[600px]">
          <style>{`
            .rbc-month-view {
              position: relative;
            }
            .rbc-day-bg {
              position: relative;
            }
            .rbc-event {
              position: relative !important;
              z-index: 1 !important;
              display: block !important;
              visibility: visible !important;
              opacity: 1 !important;
            }
            .rbc-event-content {
              display: block !important;
              visibility: visible !important;
            }
            .rbc-month-row {
              min-height: 60px;
            }
            @media (min-width: 640px) {
              .rbc-month-row {
                min-height: 80px;
              }
            }
            @media (min-width: 1024px) {
              .rbc-month-row {
                min-height: 100px;
              }
            }
            /* Week and Day view event styling */
            .rbc-day-slot .rbc-event {
              border: none !important;
              padding: 4px 8px !important;
              margin: 2px 4px !important;
              font-size: 13px !important;
              line-height: 1.4 !important;
              min-height: 24px !important;
              white-space: nowrap !important;
              overflow: hidden !important;
              text-overflow: ellipsis !important;
              border-radius: 4px !important;
              box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1) !important;
            }
            @media (min-width: 640px) {
              .rbc-day-slot .rbc-event {
                font-size: 14px !important;
                padding: 6px 10px !important;
                min-height: 28px !important;
              }
            }
            .rbc-time-slot {
              min-height: 60px;
            }
            @media (min-width: 640px) {
              .rbc-time-slot {
                min-height: 60px;
              }
            }
            .rbc-time-view {
              border: 1px solid #ddd;
            }
            .rbc-time-header-content {
              border-left: 1px solid #ddd;
            }
            .rbc-time-content {
              border-top: 2px solid #ddd;
            }
            .rbc-day-slot .rbc-time-slot {
              border-top: 1px solid #f0f0f0;
            }
            .rbc-current-time-indicator {
              background-color: #22c55e;
              height: 2px;
              z-index: 3;
            }
            .rbc-current-time-indicator::before {
              content: '';
              position: absolute;
              left: -6px;
              top: -4px;
              width: 10px;
              height: 10px;
              border-radius: 50%;
              background-color: #22c55e;
            }
            /* Month view event styling */
            .rbc-month-view .rbc-event {
              border: none;
              padding: 2px 5px;
              margin: 1px 0;
              font-size: 10px;
            }
            @media (min-width: 640px) {
              .rbc-month-view .rbc-event {
                font-size: 12px;
              }
            }
            .rbc-header {
              padding: 8px 4px;
              font-size: 12px;
            }
            @media (min-width: 640px) {
              .rbc-header {
                padding: 10px 6px;
                font-size: 14px;
              }
            }
            .rbc-toolbar {
              flex-direction: column;
              gap: 8px;
              margin-bottom: 12px;
            }
            @media (min-width: 640px) {
              .rbc-toolbar {
                flex-direction: row;
                gap: 0;
                margin-bottom: 16px;
              }
            }
            .rbc-toolbar button {
              font-size: 12px;
              padding: 4px 8px;
            }
            @media (min-width: 640px) {
              .rbc-toolbar button {
                font-size: 14px;
                padding: 6px 12px;
              }
            }
            .rbc-toolbar-label {
              font-size: 14px;
              margin: 8px 0;
            }
            @media (min-width: 640px) {
              .rbc-toolbar-label {
                font-size: 18px;
                margin: 0;
              }
            }
          `}</style>
          <BigCalendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            allDayAccessor="allDay"
            style={{ height: '100%' }}
            eventPropGetter={eventStyleGetter}
            onSelectEvent={handleSelectEvent}
            defaultView="month"
            views={['month', 'week', 'day']}
            formats={{
              dayFormat: (date, culture, localizer) => {
                if (isMobile) {
                  return localizer.format(date, 'D', culture);
                }
                return localizer.format(date, 'ddd DD', culture);
              },
              monthHeaderFormat: 'MMMM YYYY',
              dayHeaderFormat: (date, culture, localizer) => {
                if (isMobile) {
                  return localizer.format(date, 'ddd', culture);
                }
                return localizer.format(date, 'dddd, MMMM DD', culture);
              },
              dayRangeHeaderFormat: ({ start, end }) =>
                `${moment(start).format('MMM DD')} - ${moment(end).format('MMM DD')}`,
            }}
            popup
            popupOffset={{ x: 10, y: 10 }}
            onNavigate={(date) => {
              console.log('Calendar navigated to:', moment(date).format('YYYY-MM-DD'));
              console.log('Current events:', events.length);
              const eventsInView = events.filter(e => {
                const eventMonth = moment(e.start).month();
                const eventYear = moment(e.start).year();
                const viewMonth = moment(date).month();
                const viewYear = moment(date).year();
                return eventMonth === viewMonth && eventYear === viewYear;
              });
              console.log('Events in view:', eventsInView.length);
              console.log('Events in view details:', eventsInView);
            }}
            components={{
              event: (props) => {
                const eventType = props.event.type || 'interview';
                let bgColor = '#eab308';
                if (eventType === 'interview') {
                  bgColor = '#eab308';
                } else if (eventType === 'follow-up') {
                  bgColor = '#22c55e';
                } else {
                  bgColor = '#3b82f6';
                }
                
                return (
                  <div
                    {...props}
                    style={{
                      ...props.style,
                      backgroundColor: bgColor,
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '13px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      display: 'block',
                      visibility: 'visible',
                      opacity: 1,
                      minHeight: '24px',
                      lineHeight: '1.4',
                      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                    title={props.event.title}
                  >
                    {props.event.title}
                  </div>
                );
              },
            }}
          />
        </div>
      </Card>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedEvent?.title}</DialogTitle>
            <DialogDescription>Event details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">
                {selectedEvent && format(selectedEvent.start, 'MMMM dd, yyyy')}
              </span>
            </div>

            {selectedEvent?.type === 'interview' && selectedEvent.job && (
              <>
                {selectedEvent.job.interview_time && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">
                      {format(selectedEvent.start, 'h:mm a')}
                    </span>
                  </div>
                )}
                <div className="space-y-2">
                  <p className="text-sm">
                    <span className="font-medium">Company:</span> {selectedEvent.job.company}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Role:</span> {selectedEvent.job.role}
                  </p>
                </div>
              </>
            )}

            {selectedEvent?.description && (
              <div>
                <p className="text-sm font-medium mb-1">Description</p>
                <p className="text-sm text-muted-foreground">{selectedEvent.description}</p>
              </div>
            )}

            <Badge variant="secondary" className="capitalize">
              {selectedEvent?.type}
            </Badge>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
