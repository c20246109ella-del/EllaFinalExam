import { CONTACT_TO_EMAIL, RESEND_API_KEY, RESEND_FROM_EMAIL } from 'astro:env/server';
import { Resend } from 'resend';

export const prerender = false;

const maxNameLength = 100;
const maxMessageLength = 2000;
const emailPattern = /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/;

function redirectTo(path, request, reason) {
	const url = new URL(path, request.url);
	if (reason) url.searchParams.set('reason', reason);
	return Response.redirect(url, 303);
}

function escapeHtml(value) {
	return value.replace(/[&<>"']/g, (character) => {
		const entities = {
			'&': '&amp;',
			'<': '&lt;',
			'>': '&gt;',
			'"': '&quot;',
			"'": '&#39;',
		};

		return entities[character];
	});
}

export async function POST({ request }) {
	let formData;
	try {
		formData = await request.formData();
	} catch {
		return redirectTo('/error', request, 'invalid');
	}

	const nameEntry = formData.get('name');
	const emailEntry = formData.get('email');
	const messageEntry = formData.get('message');
	const websiteEntry = formData.get('website');

	if (
		typeof websiteEntry === 'string' &&
		websiteEntry.trim().length > 0
	) {
		return redirectTo('/thanks', request);
	}

	if (
		typeof nameEntry !== 'string' ||
		typeof emailEntry !== 'string' ||
		typeof messageEntry !== 'string'
	) {
		return redirectTo('/error', request, 'invalid');
	}

	const name = nameEntry.trim();
	const email = emailEntry.trim();
	const message = messageEntry.trim();

	if (
		!name ||
		name.length > maxNameLength ||
		!email ||
		email.length > 254 ||
		!emailPattern.test(email) ||
		!message ||
		message.length > maxMessageLength
	) {
		return redirectTo('/error', request, 'invalid');
	}

	if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
		console.error('Contact form is unavailable because its Resend environment variables are not configured.');
		return redirectTo('/error', request, 'configuration');
	}

	try {
		const resend = new Resend(RESEND_API_KEY);
		const { data, error } = await resend.emails.send({
			from: RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
			to: [CONTACT_TO_EMAIL],
			replyTo: email,
			subject: 'Bohol visit inquiry',
			text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
			html: `<h2>New Bohol visit inquiry</h2>
<p><strong>Name:</strong> ${escapeHtml(name)}</p>
<p><strong>Email:</strong> ${escapeHtml(email)}</p>
<p><strong>Message:</strong></p>
<p style="white-space: pre-wrap">${escapeHtml(message)}</p>`,
		});

		if (error || !data?.id) {
			console.error('Resend could not deliver a contact form message.', error?.message ?? 'No message ID returned');
			return redirectTo('/error', request, 'delivery');
		}

		return redirectTo('/thanks', request);
	} catch (error) {
		console.error(
			'Resend request failed while sending a contact form message.',
			error instanceof Error ? error.message : 'Unknown Resend error',
		);
			return redirectTo('/error', request, 'delivery');
	}
}
