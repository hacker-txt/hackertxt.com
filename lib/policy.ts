export function isDomain(value: string) {
  const labels = value.split('.');
  return (
    value.length <= 253 &&
    labels.length > 1 &&
    labels.every((label) =>
      /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label),
    ) &&
    !/^\d+$/.test(labels[labels.length - 1])
  );
}

export function policyLines(
  permission: string,
  scope?: string,
  contact?: string,
) {
  const lines = ['Allow-Pentesting: ' + permission];
  if (permission === 'yes' && scope) lines.push('Testing-Scope: ' + scope);
  if (contact) lines.push('Security-Contact: ' + contact);
  return lines;
}
