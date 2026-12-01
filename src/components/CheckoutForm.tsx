import { useState, type ChangeEvent, type FormEvent } from 'react';
import FormInput from './FormInput';
import Button from './Button';
import { formatPrice } from '../data';

export interface CustomerValues {
  name: string;
  email: string;
  card: string;
  expiry: string;
  cvc: string;
}

type FormErrors = Partial<Record<keyof CustomerValues | 'terms', string>>;

const empty: CustomerValues = { name: '', email: '', card: '', expiry: '', cvc: '' };

function validate(v: CustomerValues, terms: boolean): FormErrors {
  const e: FormErrors = {};
  if (!v.name.trim()) e.name = 'Sláðu inn nafn';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Ógilt netfang';
  if (v.card.replace(/\s/g, '').length < 16) e.card = 'Kortanúmer þarf 16 tölustafi';
  if (!/^\d{2}\/\d{2}$/.test(v.expiry)) e.expiry = 'MM/ÁÁ';
  if (!/^\d{3}$/.test(v.cvc)) e.cvc = '3 tölustafir';
  if (!terms) e.terms = 'Samþykkja þarf skilmála';
  return e;
}

interface CheckoutFormProps {
  onSubmit: (values: CustomerValues) => void;
  total: number;
}

export default function CheckoutForm({ onSubmit, total }: CheckoutFormProps) {
  const [values, setValues] = useState(empty);
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const change = (e: ChangeEvent<HTMLInputElement>) => setValues({ ...values, [e.target.name]: e.target.value });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values, terms);
    setErrors(found);
    if (Object.keys(found).length === 0) onSubmit(values);
  };

  return (
    <form className="c" data-c="CheckoutForm" onSubmit={submit} noValidate>
      <FormInput label="Nafn" name="name" placeholder="Jón Jónsson" value={values.name} error={errors.name} onChange={change} />
      <FormInput label="Netfang (miðar sendir hingað)" name="email" type="email" placeholder="nafn@daemi.is" value={values.email} error={errors.email} onChange={change} />
      <FormInput label="Kortanúmer" name="card" placeholder="•••• •••• •••• ••••" value={values.card} error={errors.card} onChange={change} />
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <FormInput label="Gildistími" name="expiry" placeholder="MM/ÁÁ" value={values.expiry} error={errors.expiry} onChange={change} />
        </div>
        <div style={{ flex: 1 }}>
          <FormInput label="CVC" name="cvc" placeholder="•••" value={values.cvc} error={errors.cvc} onChange={change} />
        </div>
      </div>
      <label className="small">
        <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} /> Ég samþykki skilmála
      </label>
      {errors.terms && <div className="error">{errors.terms}</div>}
      <div className="sticky">
        <Button type="submit" label={`Greiða ${formatPrice(total)}`} />
      </div>
    </form>
  );
}
