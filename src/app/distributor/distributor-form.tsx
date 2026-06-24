"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { distributorSchema, type DistributorFormData } from "@/lib/validations";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/providers/toast-provider";
import { useState } from "react";

export function DistributorForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DistributorFormData>({
    resolver: zodResolver(distributorSchema),
  });

  const onSubmit = async (data: DistributorFormData) => {
    setLoading(true);
    try {
      const res = await fetch("/api/distributor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to submit");
      toast("Application submitted! We'll be in touch.", "success");
      reset();
    } catch {
      toast("Failed to submit. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input id="name" label="Full Name" placeholder="Your full name" error={errors.name?.message} {...register("name")} />
        <Input id="company" label="Company" placeholder="Your company name" error={errors.company?.message} {...register("company")} />
        <Input id="country" label="Country" placeholder="Your country" error={errors.country?.message} {...register("country")} />
        <Input id="email" label="Email" type="email" placeholder="your@email.com" error={errors.email?.message} {...register("email")} />
        <Input id="phone" label="Phone" placeholder="Your phone number" error={errors.phone?.message} {...register("phone")} />
        <Textarea id="message" label="Message" placeholder="Tell us about your distribution interests..." error={errors.message?.message} {...register("message")} />
        <Button type="submit" variant="gold" size="lg" className="w-full" loading={loading}>
          Submit Application
        </Button>
      </form>
    </Card>
  );
}
