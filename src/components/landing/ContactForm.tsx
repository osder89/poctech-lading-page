"use client";

import { type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

type ContactFormProps = {
  projectTypes: string[];
};

export function ContactForm({ projectTypes }: ContactFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const whatsapp = String(formData.get("whatsapp") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const projectType = String(formData.get("projectType") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const whatsappMessage = [
      "Hola PocTech, quiero cotizar un proyecto.",
      "",
      `Nombre: ${name}`,
      `WhatsApp: ${whatsapp}`,
      `Correo: ${email}`,
      `Tipo de proyecto: ${projectType}`,
      "",
      `Necesidad: ${message}`,
    ].join("\n");

    const url = `${siteConfig.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <input
          className="form-field"
          name="name"
          placeholder="Nombre"
          required
        />
        <input
          className="form-field"
          name="whatsapp"
          placeholder="WhatsApp"
          required
        />
        <input
          className="form-field"
          name="email"
          placeholder="Correo"
          type="email"
          required
        />
        <select className="form-field" name="projectType" defaultValue="" required>
          <option value="" disabled>
            Tipo de proyecto
          </option>
          {projectTypes.map((projectType) => (
            <option key={projectType}>{projectType}</option>
          ))}
        </select>
      </div>
      <textarea
        className="form-field mt-5 min-h-36 resize-none"
        name="message"
        placeholder="Describe tu idea, problema o necesidad principal"
        required
      />
      <button className="btn btn-primary mt-6" type="submit">
        <span>Enviar solicitud</span>
        <MessageCircle size={18} />
      </button>
    </form>
  );
}
