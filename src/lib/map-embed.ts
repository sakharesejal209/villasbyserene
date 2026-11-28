// Shared by the server page (JSON-LD geo) and the client Property component.
// Kept outside any "use client" file so server components can call it.
export function getLatLngFromEmbed(
    src: string | null | undefined,
): { lat: string; lng: string } | null {
    if (!src) return null;
    const latMatch = /!3d([-.\d]+)/.exec(src);
    const lngMatch = /!2d([-.\d]+)/.exec(src);
    if (latMatch && lngMatch) return { lat: latMatch[1], lng: lngMatch[1] };
    return null;
}