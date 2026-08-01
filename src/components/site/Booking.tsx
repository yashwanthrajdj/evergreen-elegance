import { CalendarCheck, MessageCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LuxeButton } from "./LuxeButton";
import { Reveal, SectionHeading } from "./Reveal";
import { SALON, SERVICES, waLink } from "@/lib/salon";

type BookingForm = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

export function Booking() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingForm>({
    defaultValues: {
      name: "",
      phone: "",
      service: SERVICES[0]!.name,
      date: "",
      time: "",
      message: "",
    },
  });

  const onSubmit = (values: BookingForm) => {
    const text = [
      `New appointment request — ${SALON.name}`,
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Service: ${values.service}`,
      `Date: ${values.date}`,
      `Time: ${values.time}`,
      values.message ? `Note: ${values.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(waLink(text), "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp to confirm your appointment.");
  };

  const fieldClass =
    "mt-2 h-12 rounded-2xl border-border bg-background text-sm focus-visible:ring-primary";

  return (
    <section id="book" className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Book Appointment"
          title="Reserve your seat in seconds"
          subtitle="Fill in your details and we'll confirm your slot on WhatsApp right away."
        />

        <Reveal delay={0.08} className="mt-14">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="gold-frame rounded-[2.5rem] p-7 shadow-[var(--shadow-luxe)] sm:p-10"
            noValidate
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Your name"
                  className={fieldClass}
                  aria-invalid={Boolean(errors.name)}
                  {...register("name", { required: "Please enter your name" })}
                />
                {errors.name ? (
                  <p className="mt-2 text-xs text-destructive">{errors.name.message}</p>
                ) : null}
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="10-digit mobile number"
                  className={fieldClass}
                  aria-invalid={Boolean(errors.phone)}
                  {...register("phone", {
                    required: "Please enter your phone number",
                    pattern: { value: /^[0-9+\s-]{10,15}$/, message: "Enter a valid phone number" },
                  })}
                />
                {errors.phone ? (
                  <p className="mt-2 text-xs text-destructive">{errors.phone.message}</p>
                ) : null}
              </div>

              <div>
                <Label htmlFor="service">Service</Label>
                <select
                  id="service"
                  className={`${fieldClass} w-full border px-4 outline-none`}
                  {...register("service", { required: true })}
                >
                  {SERVICES.map((service) => (
                    <option key={service.name} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input
                    id="date"
                    type="date"
                    className={fieldClass}
                    aria-invalid={Boolean(errors.date)}
                    {...register("date", { required: "Pick a date" })}
                  />
                </div>
                <div>
                  <Label htmlFor="time">Preferred Time</Label>
                  <Input
                    id="time"
                    type="time"
                    className={fieldClass}
                    aria-invalid={Boolean(errors.time)}
                    {...register("time", { required: "Pick a time" })}
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={4}
                  placeholder="Anything we should know before your visit?"
                  className="mt-2 rounded-2xl border-border bg-background text-sm"
                  {...register("message")}
                />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <LuxeButton
                href="#book"
                onClick={(event) => {
                  event.preventDefault();
                  void handleSubmit(onSubmit)();
                }}
                variant="emerald"
                size="lg"
                aria-disabled={isSubmitting}
                className="cursor-pointer"
              >
                <CalendarCheck className="size-5" />
                Book Appointment
              </LuxeButton>
              <LuxeButton
                href={waLink(`Hi ${SALON.short}, I'd like to check slot availability.`)}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghostGold"
                size="lg"
              >
                <MessageCircle className="size-5" />
                Book on WhatsApp
              </LuxeButton>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">
              Open every day, {SALON.hours.split(" · ")[0]}. Walk-ins welcome subject to
              availability.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
