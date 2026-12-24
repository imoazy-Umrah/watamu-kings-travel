const form = document.querySelector('#holiday-enquiry');
const submit = form.querySelector('button[type="submit"]');
const label = form.querySelector('[data-submit-label]');
const arrow = form.querySelector('[data-submit-arrow]');
const spinner = form.querySelector('.spinner');
const status = form.querySelector('[data-form-status]');
const arrival = form.elements.namedItem('arrival');
const departure = form.elements.namedItem('departure');
const message = form.elements.namedItem('message');
const parameters = new URLSearchParams(location.search);
let pending = false;
const buttonText = label.textContent;

function prefill() {
  const enquiry = form.elements.namedItem('holiday_type');
  if (!enquiry) return;
  const type = Array.from(enquiry.options).find((option) => option.dataset.holiday === parameters.get('holiday'));
  const destination = form.elements.namedItem('destination');
  const selection = parameters.get('destination');
  if (type) enquiry.value = type.value;
  if (Array.from(destination.options).some((option) => option.value === selection)) destination.value = selection;
}

function validateDates() {
  departure.min = arrival.value;
  departure.setCustomValidity(arrival.value && departure.value && departure.value < arrival.value ? 'Choose a departure date on or after your arrival date.' : '');
}

function setStatus(text, state) {
  status.dataset.state = state;
  status.textContent = text;
}

function setPending(value) {
  pending = value;
  submit.disabled = value;
  label.textContent = value ? 'Sending…' : buttonText;
  spinner.hidden = !value;
  arrow.hidden = value;
}

prefill();
// "Request price" on a card selects that item in the form below.
document.querySelectorAll('[data-item]').forEach((link) => link.addEventListener('click', () => {
  form.elements.namedItem('rental_item').value = link.dataset.item;
}));
arrival.addEventListener('input', validateDates);
departure.addEventListener('input', validateDates);
message.addEventListener('input', () => message.setCustomValidity(''));

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (pending) return;
  validateDates();
  message.setCustomValidity(message.value.trim() ? '' : 'Please tell us a little about what you have in mind.');
  if (!form.reportValidity()) return;
  setPending(true);
  setStatus('Sending your enquiry…', 'pending');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    const result = await response.json();
    if (!response.ok || result.success !== true) throw new Error('Enquiry was not accepted.');
    form.reset();
    validateDates();
    setStatus('Thank you. Your enquiry has been sent. We’ll use the email address you provided to respond. This is not a booking confirmation.', 'success');
  } catch {
    setStatus('We couldn’t confirm that your enquiry was sent. Your details are still here. Please try again in a moment or use the email link on this page.', 'error');
  } finally {
    clearTimeout(timeout);
    setPending(false);
  }
});
