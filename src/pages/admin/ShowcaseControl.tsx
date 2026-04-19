import { useEffect, useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import api from '../../lib/api';
import { toast } from 'sonner';
import { GripVertical, Loader2 } from 'lucide-react';

function SortableItem({ id, event }: { id: string, event: any }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-white/10 rounded-2xl p-6 flex items-center space-x-6 mb-4 group hover:border-primary/30 transition-all duration-300"
    >
      <div 
        {...attributes} 
        {...listeners} 
        className="cursor-grab active:cursor-grabbing text-black/20 dark:text-white/20 hover:text-primary flex-shrink-0 p-2 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none rounded-xl transition-colors"
      >
        <GripVertical size={20} />
      </div>
      <div className="h-16 w-16 rounded-xl bg-transparent dark:bg-black/40 overflow-hidden flex-shrink-0 border border-black/5 dark:border-white/5 shadow-2xl transition-transform duration-500 group-hover:scale-110">
         {event.media && event.media.length > 0 && (
           <img src={event.media[0].url} alt="" className="w-full h-full object-cover" />
         )}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-display text-lg font-bold text-black dark:text-white group-hover:text-primary transition-colors truncate">{event.title}</h4>
        <p className="font-body text-[9px] uppercase tracking-widest text-primary font-black mt-1">{event.category}</p>
      </div>
    </div>
  );
}

export default function ShowcaseControl() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await api.get('/events');
        setEvents(res.data);
      } catch (error) {
        toast.error('Failed to load events');
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      setEvents((items) => {
        const oldIndex = items.findIndex(i => i._id === active.id);
        const newIndex = items.findIndex(i => i._id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const saveOrder = async () => {
    setSaving(true);
    try {
      const payload = events.map((event, index) => ({ _id: event._id, order: index }));
      await api.put('/events/reorder', { events: payload });
      toast.success('Cinematic sequence synchronized');
    } catch (error) {
      toast.error('Synchronization failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-primary" size={40} />
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-10 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-4xl font-bold text-black dark:text-white italic">Curated <span className="text-primary">Sequence</span></h2>
          <p className="font-body text-[10px] uppercase tracking-[0.4em] text-black/40 dark:text-white/40 mt-2">Harmonize the landing showcase layout</p>
        </div>
        <button 
          onClick={saveOrder}
          disabled={saving}
          className="group relative flex items-center justify-center space-x-3 px-8 py-4 bg-primary text-black font-body text-[10px] uppercase tracking-[0.3em] font-black rounded-2xl shadow-2xl shadow-primary/20 transition-all hover:bg-white active:scale-95 overflow-hidden"
        >
          <div className="absolute inset-0 bg-foreground/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          <span className="relative z-10">{saving ? 'Syncing...' : 'Commit Sequence'}</span>
        </button>
      </div>

      <div className="bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:bg-white/5 dark:shadow-none backdrop-blur-xl border border-black/10 dark:border-white/10 p-2 rounded-[2rem] shadow-3xl">
        <div className="p-8 border-b border-black/5 dark:border-white/5">
          <p className="font-body text-[10px] uppercase tracking-[0.2em] text-black/20 dark:text-white/20 italic">Manipulate the vertical stack to alter the landing experience.</p>
        </div>

        <div className="p-8">
          {events.length === 0 ? (
            <div className="p-16 text-center text-black/20 dark:text-white/20 font-body text-xs uppercase tracking-widest italic">
              No manifestations available for sequence.
            </div>
          ) : (
            <DndContext 
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext 
                items={events.map(e => e._id)}
                strategy={verticalListSortingStrategy}
              >
                {events.map(event => (
                  <SortableItem key={event._id} id={event._id} event={event} />
                ))}
              </SortableContext>
            </DndContext>
          )}
        </div>
      </div>
    </div>
  );
}
