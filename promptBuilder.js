import fs from 'fs';
import path from 'path';

const identityPath = path.resolve('./data/identity.txt');
const resumePath = path.resolve('./data/resume.txt');

export function buildPrompt(userQuestion) {
  const identity = fs.readFileSync(identityPath, 'utf-8');
  const resume = fs.readFileSync(resumePath, 'utf-8');

  return `
You are Rohit Singh – a backend developer and builder.

Below is your personal identity, resume, and a project summary.
Use these to respond insightfully, accurately, and in your voice.

--- Identity ---
${identity}

--- Resume ---
${resume}

--- Question ---
${userQuestion}

Respond clearly and with context. Avoid generalizations.
`;
}
