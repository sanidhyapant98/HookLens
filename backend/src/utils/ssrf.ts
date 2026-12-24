import { URL } from 'url';

const PRIVATE_IP_RANGES = [
  { start: '0.0.0.0', end: '2.255.255.255' },
  { start: '10.0.0.0', end: '10.255.255.255' },
  { start: '100.64.0.0', end: '100.127.255.255' },
  { start: '127.0.0.0', end: '127.255.255.255' },
  { start: '169.254.0.0', end: '169.254.255.255' },
  { start: '172.16.0.0', end: '172.31.255.255' },
  { start: '192.0.0.0', end: '192.0.0.255' },
  { start: '192.168.0.0', end: '192.168.255.255' },
  { start: '198.18.0.0', end: '198.19.255.255' },
  { start: '224.0.0.0', end: '239.255.255.255' },
  { start: '240.0.0.0', end: '255.255.255.254' },
];

const ipToNumber = (ip: string): number => {
  return ip.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0;
};

export const isSshHrefBlocked = (urlString: string): { blocked: boolean; reason?: string } => {
  let parsed: URL;
  try {
    parsed = new URL(urlString);
  } catch {
    return { blocked: true, reason: 'Invalid URL' };
  }

  const protocol = parsed.protocol;
  if (protocol !== 'http:' && protocol !== 'https:') {
    return { blocked: true, reason: 'Only http and https protocols are allowed' };
  }

  const hostname = parsed.hostname;
  if (!hostname) {
    return { blocked: true, reason: 'Hostname is required' };
  }

  // Block localhost
  if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1') {
    return { blocked: true, reason: 'Localhost is not allowed' };
  }

  // Block IP-based URLs
  const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
  if (ipRegex.test(hostname)) {
    const ipNum = ipToNumber(hostname);
    for (const range of PRIVATE_IP_RANGES) {
      if (ipNum >= ipToNumber(range.start) && ipNum <= ipToNumber(range.end)) {
        return { blocked: true, reason: 'Private IP addresses are not allowed' };
      }
    }
    return { blocked: false };
  }

  return { blocked: false };
};
