import { useState, useEffect } from 'react';
import FormField from '../components/FormField.jsx';
import { validateOrderForm } from '../utils/formValidation.js';

function OrderPage() {
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('orderDraft');
    return saved
      ? JSON.parse(saved)
      : { name: '', email: '', phone: '', comment: '' };
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    localStorage.setItem('orderDraft', JSON.stringify(formData));
  }, [formData]);

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    setSuccessMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      return; 
    }


    setSuccessMessage('Заявка успешно подготовлена. Данные не отправлены на сервер.');
    setFormData({ name: '', email: '', phone: '', comment: '' });
    localStorage.removeItem('orderDraft');
    setIsSubmitted(false);
  }

  return (
    <section className="section">
      <h2>Оформление заявки</h2>

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Имя"
          name="name"
          type="text"
          value={formData.name}
          error={isSubmitted ? errors.name : undefined}
          onChange={handleFieldChange}
          placeholder="Ваше имя"
        />

        <FormField
          label="E-mail"
          name="email"
          type="email"
          value={formData.email}
          error={isSubmitted ? errors.email : undefined}
          onChange={handleFieldChange}
          placeholder="example@mail.ru"
        />

        <FormField
          label="Телефон"
          name="phone"
          type="tel"
          value={formData.phone}
          error={isSubmitted ? errors.phone : undefined}
          onChange={handleFieldChange}
          placeholder="+7 (999) 123-45-67"
        />

        <FormField
          label="Комментарий"
          name="comment"
          as="textarea"
          value={formData.comment}
          error={isSubmitted ? errors.comment : undefined}
          onChange={handleFieldChange}
          placeholder="Необязательно"
        />

        <button className="button button--primary" type="submit">
          Отправить заявку
        </button>

        {successMessage && (
          <p className="form-success">{successMessage}</p>
        )}
      </form>
    </section>
  );
}

export default OrderPage;