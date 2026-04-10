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
import { GripVertical } from 'lucide-react';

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
    <div ref={setNodeRef} style={style} className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex items-center space-x-4 mb-3">
      <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-gray-500 hover:text-gray-300 flex-shrink-0">
        <GripVertical />
      </div>
      <div className="h-12 w-12 rounded bg-gray-800 overflow-hidden flex-shrink-0 border border-gray-700">
         {event.media && event.media.length > 0 && (
           <img src={event.media[0].url} alt="" className="w-full h-full object-cover" />
         )}
      </div>
      <div>
        <h4 className="font-semibold text-gray-200">{event.title}</h4>
        <p className="text-xs text-teal-400">{event.category}</p>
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
        // Filter out those we want on showcase if applicable, but for now we sort all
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
      toast.success('Showcase order saved successfully');
    } catch (error) {
      toast.error('Failed to save order');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-3xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Showcase Control</h2>
        <button 
          onClick={saveOrder}
          disabled={saving}
          className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-400 hover:to-blue-400 text-white font-semibold flex items-center space-x-2 px-6 py-2 rounded-lg transition-transform active:scale-95 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Layout Order'}
        </button>
      </div>

      <p className="text-gray-400 mb-6 text-sm">Drag and drop items to reorder how they appear on the main website portfolio showcase.</p>

      {events.length === 0 ? (
        <div className="p-8 text-center bg-gray-900 border border-gray-800 rounded-xl text-gray-500">
          No events available to display.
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
  );
}
