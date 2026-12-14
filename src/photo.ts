// Photos live in public/backgrounds; sources are listed in CREDITS.md there.
export const photo = (name: string) => ({ backgroundImage: `url(${import.meta.env.BASE_URL}backgrounds/${name}.webp)` })
