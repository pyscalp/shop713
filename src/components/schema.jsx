import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod'; // Assuming zod is available or we'll use basic validation
import { z } from 'zod'; // Placeholder for Zod, if not available, we'll use basic validation
import FormInput from './FormInput';
import Button from './Button';

// Basic validation if Zod is not available or for simplicity
const schema = z.object({
  name: z.string().min(3, { message: "Nama harus minimal 3 karakter." }),
  email: z.string().email({ message: "Format email tidak valid." }),
  subject: z.string().min(3, { message: "Subjek harus minimal 3 karakter." }),
  message: z.string().min(10, { message: "Pesan harus minimal 10 karakter." }),
});

// Fallback validation if Zod is not available
const basicValidationSchema = {
  name: { required: "Nama wajib diisi", minLength: { value: 3, message: "Nama harus minimal 3 karakter." } },
  email: { required: "Email wajib diisi", pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i, message: "Format email tidak valid." } },
  subject: { required: "Subjek wajib diisi", minLength: { value: 3, message: "Subjek harus minimal 3 karakter." } },
  message: { required: "Pesan wajib diisi", minLength: { value: 10, message: "Pesan harus minimal 10 karakter." } },
};

function ContactForm() {
  // Use basic validation if Zod is not available
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema), // Use this if Zod is available and installed
    // defaultValues: { name: '', email: '', subject: '', message: '' }, // Optional: set default values
  });

  // If Zod is not available, use this:
  // const { register, handleSubmit, formState: { errors } } = useForm({
  //   defaultValues: { name: '', email: '', subject: '', message: '' },
  // });

  const onSubmit = (data) => {
    console.log(data);
    // Handle form submission logic here (e.g., send to an API)
    alert('Pesan Anda telah terkirim!');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-8 rounded-lg shadow-custom-card">
      <h2 className="text-3xl font-bold text-center text-primary mb-6">Hubungi Kami</h2>
      <p className="text-center text-gray-600 mb-6">Ada pertanyaan atau ingin berdiskusi? Jangan ragu untuk menghubungi kami.</p>

      <FormInput
        label="Nama Lengkap"
        name="name"
        type="text"
        placeholder="Masukkan nama Anda"
        register={register}
        errors={errors}
        // For basic validation:
        // {...register("name", basicValidationSchema.name)}
      />
      <FormInput
        label="Alamat Email"
        name="email"
        type="email"
        placeholder="Masukkan email Anda"
        register={register}
        errors={errors}
        // For basic validation:
        // {...register("email", basicValidationSchema.email)}
      />
      <FormInput
        label="Subjek"
        name="subject"
        type="text"
        placeholder="Apa yang ingin Anda tanyakan?"
        register={register}
        errors={errors}
        // For basic validation:
        // {...register("subject", basicValidationSchema.subject)}
      />
      <div>
        <label htmlFor="message" className="form-label">Pesan</label>
        <textarea
          id="message"
          rows="5"
          {...register('message')}
          placeholder="Tulis pesan Anda di sini..."
          className={`form-input ${errors.message ? 'border-red-500 focus:ring-red-500' : ''}`}
          // For basic validation:
          // {...register('message', basicValidationSchema.message)}
        ></textarea>
        {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
      </div>

      <Button type="submit" variant="primary" className="w-full">Kirim Pesan</Button>
    </form>
  );
}

export default ContactForm;