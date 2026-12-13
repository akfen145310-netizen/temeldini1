// Tarayıcının alert() kutusu yerine sayfa içi bildirim.
export const UYARI_OLAYI = 'tdb-uyari';

export function uyari(mesaj: string) {
  window.dispatchEvent(new CustomEvent<string>(UYARI_OLAYI, { detail: mesaj }));
}
