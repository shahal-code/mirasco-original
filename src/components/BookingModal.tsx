"use client";

import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import BookingSection from "./BookingSection";
import { ReactNode } from "react";

interface BookingModalProps {
  trigger?: ReactNode;
  isOpen?: boolean;
  onClose?: () => void;
}

const BookingModal = ({ trigger, isOpen, onClose }: BookingModalProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose?.()}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="max-w-4xl bg-black/90 border-primary/20 backdrop-blur-xl p-0 overflow-hidden rounded-[2rem]">
        <DialogHeader className="p-8 pb-0">
          <DialogTitle className="font-display text-3xl font-bold text-primary">Bespoke Reservation</DialogTitle>
          <DialogDescription className="font-body text-sm text-muted-foreground">
            Complete the steps below to secure your elite production team.
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[80vh] overflow-y-auto">
          <BookingSection isModal={true} />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
