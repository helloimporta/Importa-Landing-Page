type EventProperties = Record<string, string>;

export function trackEvent(name: string, properties?: EventProperties) {
  const { umami } = window as Window & {
    umami?: { track: (name: string, data?: EventProperties) => Promise<unknown> };
  };

  void umami?.track(name, properties).catch(() => {});
}

export const bookingUrl = 'https://cal.com/importa?utm_source=importa.pro';
