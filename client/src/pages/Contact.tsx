import { useState } from 'react';
import { MapPin, Phone, Clock, Instagram } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  const subjects = [
    'Direito Civil',
    'Direito de Família',
    'Direito do Consumidor',
    'Direito de Trânsito',
    'Direito Preventivo',
    'Outro'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.subject || !formData.message) {
      toast.error('Por favor, preencha todos os campos');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Mensagem enviada com sucesso! Entraremos em contato em breve.');
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast.error('Erro ao enviar mensagem. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a2847] to-[#0f1620] text-white py-16 md:py-24">
        <div className="container">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Contato</h1>
          <p className="text-xl text-gray-200 max-w-2xl">
            Entre em contato conosco para agendar uma consulta
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-py bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <div className="space-y-8">
                {/* Address */}
                <div className="card-depth p-6">
                  <div className="flex items-start gap-4">
                    <MapPin size={24} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-serif font-bold text-[#1a2847] mb-2">Endereço</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Praça Vieira do Couto, 90, Conj. 01<br />
                        Jardim Vila Formosa<br />
                        São Paulo, SP<br />
                        CEP 03470-010
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="card-depth p-6">
                  <div className="flex items-start gap-4">
                    <Phone size={24} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-serif font-bold text-[#1a2847] mb-2">Telefone/WhatsApp</h3>
                      <a
                        href="tel:+5511978960781"
                        className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm"
                      >
                        (11) 97896-0781
                      </a>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="card-depth p-6">
                  <div className="flex items-start gap-4">
                    <Clock size={24} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-serif font-bold text-[#1a2847] mb-2">Horário</h3>
                      <p className="text-gray-600 text-sm">
                        <strong>Seg-Sex:</strong> 09:00 - 18:00<br />
                        <strong>Sab-Dom:</strong> Fechado
                      </p>
                    </div>
                  </div>
                </div>

                {/* Instagram */}
                <div className="card-depth p-6">
                  <div className="flex items-start gap-4">
                    <Instagram size={24} className="text-[#5b9bd5] flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-serif font-bold text-[#1a2847] mb-2">Instagram</h3>
                      <a
                        href="https://www.instagram.com/wilker_tezoto_adv"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#5b9bd5] hover:text-[#3d7ab8] font-medium text-sm"
                      >
                        @wilker_tezoto_adv
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="card-depth p-8 md:p-12">
                <h2 className="font-serif text-3xl font-bold text-[#1a2847] mb-8">
                  Envie uma Mensagem
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#1a2847] mb-2">
                      Nome *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5b9bd5] focus:border-transparent"
                      placeholder="Seu nome completo"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#1a2847] mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5b9bd5] focus:border-transparent"
                      placeholder="seu@email.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#1a2847] mb-2">
                      Telefone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5b9bd5] focus:border-transparent"
                      placeholder="(11) 98765-4321"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-[#1a2847] mb-2">
                      Assunto *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5b9bd5] focus:border-transparent"
                    >
                      <option value="">Selecione um assunto</option>
                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#1a2847] mb-2">
                      Mensagem *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5b9bd5] focus:border-transparent resize-none"
                      placeholder="Descreva seu caso ou dúvida..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Enviando...' : 'Enviar Mensagem'}
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    * Campos obrigatórios
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-[#f9fafb]">
        <div className="container text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-[#1a2847]">
            Prefere Falar Direto?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Entre em contato via WhatsApp para uma resposta mais rápida
          </p>
          <a
            href="https://wa.me/5511978960781"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            Abrir WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
