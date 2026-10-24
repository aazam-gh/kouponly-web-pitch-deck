const APP_LINK = 'kouponly://'

export const onRequestGet: PagesFunction = () =>
  new Response(null, {
    status: 302,
    headers: {
      'Cache-Control': 'no-store',
      Location: APP_LINK,
    },
  })
