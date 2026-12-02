/**
 * Community events: the firm's own giveaways, drives, and sponsorships.
 *
 * Adding the next one is an entry in this array, not a new page. The hub
 * lists it, its own page appears, the sitemap and the footer pick it up, and
 * both languages come from the same object. That is the whole point of the
 * shape: a turkey drive every November should never be a new build.
 *
 * Per-event copy lives here rather than in `content/`, for the same reason
 * `jobs.ts` carries its own: `Content` describes the site's chrome, and one
 * event's paragraphs are not chrome. The labels around them are, and those
 * stay in `content/` so every event reuses them.
 *
 * An event stays up after it happens. For a law firm, a page proving the
 * firm fed a hundred families is a credibility signal that keeps earning
 * long after the turkeys are gone, so nothing here expires. Once the event
 * is over, fill in `recap` and `photos` and the page grows a closing section
 * on its own.
 */

import type { Lang } from "@/lib/i18n";

/** One line of the "when and where" rail. */
export type EventFact = { label: string; value: string[] };

export type EventPhoto = {
  /** Under `public/community/`. */
  src: string;
  width: number;
  height: number;
  alt: Record<Lang, string>;
  /** A wide photograph takes two columns in the mosaic. */
  wide?: boolean;
  /**
   * CSS `object-position`, for a photograph whose subject is not in the
   * middle of the frame. The mosaic crops to its own cells, so a portrait
   * shot needs to say where the people are.
   */
  position?: string;
};

export type EventImage = { src: string; width: number; height: number };

/**
 * Where an event happens, when that is not the firm's own parking lot. The
 * `Event` markup's `location` and the "open the map" link both read this.
 */
export type EventPlace = {
  name: string;
  streetAddress: string;
  locality: string;
  region: string;
  postalCode: string;
  mapsUrl: string;
};

/** Everything that changes between English and Spanish for one event. */
export type EventCopy = {
  /** Metadata title. Carries the keyword, not a slogan. */
  title: string;
  description: string;
  eyebrow: string;
  /** The `h1`, as art-directed lines. Must contain the keyword. */
  titleLines: string[];
  lede: string;
  /** Short label for the hub listing and the breadcrumb. */
  name: string;
  /** Two lines on the hub card. */
  summary: string;
  /**
   * The one sentence the homepage strip carries. Written to stand alone,
   * because that is the only place it appears and it has to make sense to
   * somebody who came to the site about a car wreck.
   */
  notice: string;
  whenWhereEyebrow: string;
  whenWhereTitle: string;
  facts: EventFact[];
  /** Under the address, pointing at the map link. */
  directions: string;
  flyerAlt: string;
  howEyebrow: string;
  howTitle: string;
  steps: { title: string; body: string }[];
  whyEyebrow: string;
  whyTitle: string;
  whyBody: string[];
  askEyebrow: string;
  askTitle: string;
  askBody: string;
  askCta: string;
  /** Written after the event, alongside `photos`. */
  recap?: {
    eyebrow: string;
    title: string;
    body: string[];
    /**
     * The homepage strip's sentence once the event is over, and the label on
     * its link. The strip carries these through the end of the event's year.
     */
    notice: string;
    cta: string;
  };
};

export type CommunityEvent = {
  /** Stable across languages, so the toggle maps one side to the other. */
  key: string;
  /** Localized path segment. */
  slug: Record<Lang, string>;
  /** Local date, ISO. */
  date: string;
  /** Local 24h start and end, used for the `Event` schema's offsets. */
  start: string;
  /**
   * When the firm stops handing turkeys out. The copy says "until they are
   * gone" because a hundred turkeys may well go sooner, but `Event` markup
   * wants a real `endDate`, so one is stated here.
   */
  end: string;
  /** IANA offset for the event's own date, which is after the DST change. */
  utcOffset: string;
  /** The day the page went live, for the offer's `validFrom`. */
  announced: string;
  /**
   * One piece of artwork, or one per language when the firm supplies the
   * flyer in both. Read it through `eventFlyer`.
   */
  flyer?: EventImage | Record<Lang, EventImage>;
  /**
   * Open Graph image. Falls back to the flyer. Its alt text is the first
   * photograph's, since that is what it is cropped from.
   */
  ogImage?: EventImage;
  /** Absent means the firm's office, which is where most of these happen. */
  place?: EventPlace;
  /** A school or other partner hosting alongside the firm. */
  coHost?: { name: string };
  /**
   * The `Event` markup's name and description. English on both language
   * pages, as the turkey drive's always were.
   */
  schema: { name: string; description: string };
  photos?: EventPhoto[];
  copy: Record<Lang, EventCopy>;
};

export const events: CommunityEvent[] = [
  {
    key: "turkey-drive-2026",
    slug: { en: "turkey-drive-2026", es: "entrega-de-pavos-2026" },
    date: "2026-11-21",
    start: "10:00",
    end: "13:00",
    utcOffset: "-06:00",
    announced: "2026-10-21",
    schema: {
      name: "Andre Thomas Law Turkey Drive",
      description:
        "Free turkey giveaway for Houston families. 100 turkeys with all the fixings, first come first served.",
    },
    flyer: {
      /**
       * The firm's own artwork, converted from the supplied PNG to WebP:
       * 2.3 MB to 241 KB at identical dimensions. Worth doing because this
       * file is also the Open Graph image, and a share card is fetched by
       * the scraper at full size rather than through the image optimizer.
       *
       * The frame takes its aspect ratio from these two numbers, so a
       * replacement of any shape is mounted rather than cropped or
       * stretched. Correct them if the artwork changes.
       */
      src: "/community/turkey-drive-2026-flyer.webp",
      width: 1122,
      height: 1402,
    },
    /**
     * A 1200 by 630 crop of the team photograph. A JPEG rather than WebP
     * because this one is only ever fetched by share-card scrapers, and not
     * all of them read WebP.
     */
    ogImage: {
      src: "/community/andre-thomas-law-turkey-drive-2026-og.jpg",
      width: 1200,
      height: 630,
    },
    /**
     * Mosaic order matters: wide, narrow, narrow, wide fills two even rows
     * of three columns, with each narrow cell stretched to its row.
     */
    photos: [
      {
        src: "/community/andre-thomas-law-turkey-drive-2026-team.webp",
        width: 1200,
        height: 1600,
        wide: true,
        position: "50% 55%",
        alt: {
          en: "The Andre Thomas Law team in maroon firm shirts under the firm's blue tent at the 2026 Thanksgiving turkey drive in Northwest Houston.",
          es: "El equipo de Andre Thomas Law con camisetas guinda de la firma bajo la carpa azul de la firma en la entrega de pavos de Acción de Gracias 2026 en el noroeste de Houston.",
        },
      },
      {
        src: "/community/andre-thomas-law-turkey-drive-2026-packing-bags.webp",
        width: 1200,
        height: 1600,
        position: "50% 58%",
        alt: {
          en: "Two Andre Thomas Law team members packing Thanksgiving grocery bags with boxes of mashed potatoes at the firm's free turkey giveaway in Houston.",
          es: "Dos integrantes del equipo de Andre Thomas Law llenando bolsas de comida de Acción de Gracias con cajas de puré de papa en la entrega gratis de pavos de la firma en Houston.",
        },
      },
      {
        src: "/community/andre-thomas-law-turkey-drive-2026-volunteers.webp",
        width: 1600,
        height: 1200,
        alt: {
          en: "Volunteers filling rows of Andre Thomas Law tote bags with Thanksgiving fixings in a Northwest Houston parking lot during the firm's annual turkey drive.",
          es: "Voluntarios llenando filas de bolsas de Andre Thomas Law con acompañamientos de Acción de Gracias en un estacionamiento del noroeste de Houston durante la entrega anual de pavos de la firma.",
        },
      },
      {
        src: "/community/andre-thomas-law-turkey-drive-2026-guilty-of-giving-back.webp",
        width: 1600,
        height: 891,
        wide: true,
        alt: {
          en: "Back of a maroon Andre Thomas Law volunteer shirt that reads Guilty of Giving Back, Proudly Serving Our Community, at the Houston turkey drive.",
          es: "Espalda de una camiseta guinda de voluntaria de Andre Thomas Law que dice Guilty of Giving Back, Proudly Serving Our Community, en la entrega de pavos en Houston.",
        },
      },
    ],
    copy: {
      en: {
        title: "Thanksgiving Turkey Drive in Houston, 2026 | Andre Thomas Law",
        description:
          "Andre Thomas Law gave away 100 free turkeys with all the fixings to Northwest Houston families on November 21, 2026. See photos from the firm's annual Thanksgiving turkey drive.",
        eyebrow: "Community",
        titleLines: ["Thanksgiving Turkey Drive", "in Houston"],
        lede:
          "On Saturday, November 21, 2026, we gave away 100 turkeys with all the fixings in the parking lot of our office on Northwest Freeway. Every one of them went home with a Houston family.",
        name: "Turkey Drive 2026",
        summary:
          "One hundred turkeys with all the fixings went home with Houston families from our office parking lot on Northwest Freeway.",
        notice: "We are giving away 100 free turkeys on Saturday, November 21.",
        whenWhereEyebrow: "When and where",
        whenWhereTitle: "A Saturday morning, in our parking lot.",
        facts: [
          { label: "Day", value: ["Saturday, November 21, 2026"] },
          {
            label: "Time",
            value: ["Started at 10:00 in the morning", "We stayed until the last turkey was gone"],
          },
          {
            label: "Place",
            value: [
              "Our office parking lot",
              "13201 Northwest Freeway, Suite 485",
              "Houston, TX 77040",
            ],
          },
          { label: "Cost", value: ["Free. No sign up and no paperwork."] },
        ],
        directions: "Open the map",
        flyerAlt:
          "Thanksgiving Turkey Drive flyer. The Andre Thomas Law team outside the firm's Houston office, above a table of Thanksgiving food.",
        howEyebrow: "How it worked",
        howTitle: "Three things about the day.",
        steps: [
          {
            title: "Nobody signed up",
            body:
              "There was no sign up, no form, and no proof of anything. Nobody had to be a client of the firm. People came as they were.",
          },
          {
            title: "First come, first served",
            body:
              "We had 100 turkeys and each one came with a bag of fixings. We handed them out in the order people arrived until they were gone.",
          },
          {
            title: "Right in our lot",
            body:
              "We set up under the firm's tent in the parking lot outside our building at 13201 Northwest Freeway.",
          },
        ],
        whyEyebrow: "Why we do this",
        whyTitle: "This is our neighborhood too.",
        whyBody: [
          "Thanksgiving gets expensive fast, and plenty of families around Northwest Houston are already stretched thin by the time November shows up. A turkey should not be the thing that decides whether a family sits down together.",
          "Our office is on this freeway and our clients live on these streets. Handing a neighbor a turkey is a small thing to do. We would rather do the small thing than talk about it.",
        ],
        askEyebrow: "Next year",
        askTitle: "We do this every November.",
        askBody:
          "The turkey drive is an annual event. If you want to know when the next one is, or you would like to help, call the office. Someone will pick up.",
        askCta: "Call 713-212-3003",
        /**
         * The firm's own words from its Google Business Profile post, with
         * the date, the count, and the place added so the page says what
         * happened to somebody who was not there.
         */
        recap: {
          eyebrow: "How it went",
          title: "Guilty of giving back.",
          body: [
            "We had an absolutely amazing turnout at our annual Turkey Drive. On Saturday, November 21, 2026, all 100 turkeys, each with a bag of fixings, went home with families from across Northwest Houston.",
            "At Andre Thomas Law we believe in serving our community, not just inside the courtroom. Thank you to everyone who came out and helped make this event a success.",
            "Happy Thanksgiving from all of us at Andre Thomas Law, PLLC, your Houston, Texas personal injury attorney.",
          ],
          notice: "Guilty of giving back: all 100 turkeys went home with Houston families.",
          cta: "See the photos",
        },
      },
      es: {
        title: "Entrega de Pavos de Acción de Gracias en Houston, 2026 | Andre Thomas Law",
        description:
          "Andre Thomas Law entregó 100 pavos gratis con todos los acompañamientos a familias del noroeste de Houston el 21 de noviembre de 2026. Vea las fotos de la entrega anual de pavos de la firma.",
        eyebrow: "Comunidad",
        titleLines: ["Entrega de Pavos", "en Houston"],
        lede:
          "El sábado 21 de noviembre de 2026 entregamos 100 pavos con todos los acompañamientos en el estacionamiento de nuestra oficina en Northwest Freeway. Todos se fueron a casa con una familia de Houston.",
        name: "Entrega de Pavos 2026",
        summary:
          "Cien pavos con todos los acompañamientos se fueron a casa con familias de Houston desde el estacionamiento de nuestra oficina en Northwest Freeway.",
        notice: "Entregamos 100 pavos gratis el sábado 21 de noviembre.",
        whenWhereEyebrow: "Cuándo y dónde",
        whenWhereTitle: "Un sábado por la mañana, en nuestro estacionamiento.",
        facts: [
          { label: "Día", value: ["Sábado 21 de noviembre de 2026"] },
          {
            label: "Hora",
            value: ["Comenzamos a las 10:00 de la mañana", "Nos quedamos hasta que se entregó el último pavo"],
          },
          {
            label: "Lugar",
            value: [
              "El estacionamiento de nuestra oficina",
              "13201 Northwest Freeway, Suite 485",
              "Houston, TX 77040",
            ],
          },
          { label: "Costo", value: ["Gratis. Sin registro y sin papeleo."] },
        ],
        directions: "Abrir el mapa",
        flyerAlt:
          "Volante de la entrega de pavos de Acción de Gracias. El equipo de Andre Thomas Law afuera de la oficina de la firma en Houston, sobre una mesa de comida de Acción de Gracias.",
        howEyebrow: "Cómo funcionó",
        howTitle: "Tres cosas sobre ese día.",
        steps: [
          {
            title: "Nadie se registró",
            body:
              "No hubo registro, ni formulario, ni que comprobar nada. Nadie tenía que ser cliente de la firma. La gente vino como estaba.",
          },
          {
            title: "Por orden de llegada",
            body:
              "Teníamos 100 pavos y cada uno venía con una bolsa de acompañamientos. Los entregamos en el orden en que llegó la gente, hasta que se acabaron.",
          },
          {
            title: "En nuestro estacionamiento",
            body:
              "Nos instalamos bajo la carpa de la firma, en el estacionamiento afuera de nuestro edificio en 13201 Northwest Freeway.",
          },
        ],
        whyEyebrow: "Por qué lo hacemos",
        whyTitle: "Este barrio también es el nuestro.",
        whyBody: [
          "El Día de Acción de Gracias se vuelve caro muy rápido, y muchas familias del noroeste de Houston ya vienen apretadas cuando llega noviembre. Un pavo no debería ser lo que decide si una familia se sienta junta a la mesa.",
          "Nuestra oficina está en esta autopista y nuestros clientes viven en estas calles. Darle un pavo a un vecino es algo pequeño. Preferimos hacer lo pequeño que hablar de ello.",
        ],
        askEyebrow: "El próximo año",
        askTitle: "Lo hacemos cada noviembre.",
        askBody:
          "La entrega de pavos es un evento anual. Si quiere saber cuándo es la próxima, o le gustaría ayudar, llame a la oficina. Alguien le contesta.",
        askCta: "Llame al 713-212-3003",
        recap: {
          eyebrow: "Cómo salió",
          title: "Culpables de devolverle a la comunidad.",
          body: [
            "Tuvimos una participación absolutamente increíble en nuestra entrega anual de pavos. El sábado 21 de noviembre de 2026, los 100 pavos, cada uno con una bolsa de acompañamientos, se fueron a casa con familias de todo el noroeste de Houston.",
            "En Andre Thomas Law creemos en servir a nuestra comunidad, no solo dentro de la sala del tribunal. Gracias a todos los que vinieron y ayudaron a que este evento fuera un éxito.",
            "Feliz Día de Acción de Gracias de parte de todos en Andre Thomas Law, PLLC, su abogado de lesiones personales en Houston, Texas.",
          ],
          notice:
            "Culpables de devolverle a la comunidad: los 100 pavos se fueron a casa con familias de Houston.",
          cta: "Ver las fotos",
        },
      },
    },
  },
  {
    key: "toy-drive-2026",
    slug: { en: "toy-drive-2026", es: "entrega-de-juguetes-2026" },
    date: "2026-12-19",
    start: "10:00",
    /**
     * The flyer says "until toys last". This end is for the markup only and
     * is not printed anywhere on the page.
     */
    end: "13:00",
    utcOffset: "-06:00",
    announced: "2026-12-02",
    /**
     * The firm's flyer came as one image with both languages side by side.
     * Each half is 762 by 1024, so these are smaller than the turkey drive's
     * artwork. Replace them, and the numbers, if the originals turn up.
     */
    flyer: {
      en: { src: "/community/toy-drive-2026-flyer.webp", width: 762, height: 1024 },
      es: { src: "/community/entrega-de-juguetes-2026-volante.webp", width: 762, height: 1024 },
    },
    place: {
      name: "Worsham Elementary",
      streetAddress: "3007 Hartwick Rd",
      locality: "Houston",
      region: "TX",
      postalCode: "77093",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Worsham+Elementary+3007+Hartwick+Rd+Houston+TX+77093",
    },
    coHost: { name: "Worsham Elementary" },
    schema: {
      name: "Santa's Workshop Toy Drive by Andre Thomas Law and Worsham Elementary",
      description:
        "Free drive-thru toy giveaway for Houston children in grades K-12 at Worsham Elementary. One toy per child, first come first served, until the toys are gone. Child must be present.",
    },
    copy: {
      en: {
        title: "Free Toy Drive in Houston, December 2026 | Andre Thomas Law",
        description:
          "Santa's Workshop Toy Drive: free toys for Houston kids in grades K-12 on Saturday, December 19, 2026 at 10 AM. Drive-thru at Worsham Elementary, hosted with Andre Thomas Law.",
        eyebrow: "Community",
        titleLines: ["Santa's Workshop", "Toy Drive in Houston"],
        lede:
          "On Saturday, December 19, 2026, Andre Thomas Law and Worsham Elementary are giving away free toys to Houston kids. It is a drive-thru at the front of the school, it starts at 10 in the morning, and it runs until the toys are gone.",
        name: "Toy Drive 2026",
        summary:
          "A free drive-thru toy giveaway for kids in grades K-12, hosted with Worsham Elementary on Hartwick Road. Saturday, December 19 at 10 AM.",
        notice: "Free toys for Houston kids on Saturday, December 19, at Worsham Elementary.",
        whenWhereEyebrow: "When and where",
        whenWhereTitle: "A Saturday morning, at the front of the school.",
        facts: [
          { label: "Day", value: ["Saturday, December 19, 2026"] },
          {
            label: "Time",
            value: ["Starts at 10:00 in the morning", "We stay until the toys are gone"],
          },
          {
            label: "Place",
            value: [
              "Worsham Elementary, at the front of the campus",
              "3007 Hartwick Rd",
              "Houston, TX 77093",
            ],
          },
          { label: "Who", value: ["Any child in grades K-12. One toy per child."] },
          { label: "Cost", value: ["Free. No sign up and no paperwork."] },
        ],
        directions: "Open the map",
        flyerAlt:
          "Santa's Workshop Toy Drive flyer. Santa waves from a red pickup truck loaded with presents. Saturday, December 19th at 10 AM, hosted by Andre Thomas Law and Worsham Elementary.",
        howEyebrow: "How it works",
        howTitle: "Three things to know before you come.",
        steps: [
          {
            title: "Stay in your car",
            body:
              "It is a drive-thru. Pull up to the front of Worsham Elementary at 3007 Hartwick Road and we bring the toy to your window.",
          },
          {
            title: "Bring your child",
            body:
              "Each child gets one toy, and the child has to be in the car to receive it. We have toys for every grade from kindergarten through 12th.",
          },
          {
            title: "First come, first served",
            body:
              "There is no sign up and nothing to prove. Your child does not have to attend Worsham and you do not have to be a client of the firm. We hand toys out in the order cars arrive until they are gone.",
          },
        ],
        whyEyebrow: "Why we do this",
        whyTitle: "Every kid should have something to open.",
        whyBody: [
          "December is a hard month for a lot of Houston families. Rent and groceries do not take a holiday, and a toy is often the first thing a tight budget lets go of.",
          "A school already knows its neighborhood, so we teamed up with Worsham Elementary to do this where families already are. We serve our community outside the courtroom too, and this is one more way to do it.",
        ],
        askEyebrow: "Questions",
        askTitle: "Ask us, and tell a neighbor.",
        askBody:
          "If you have a question about the toy drive, call the office. Someone will pick up. And please share this page with friends and neighbors, so every child in our community can be part of it.",
        askCta: "Call 713-212-3003",
      },
      es: {
        title: "Entrega de Juguetes Gratis en Houston, Diciembre 2026 | Andre Thomas Law",
        description:
          "El Taller de Santa: juguetes gratis para niños de Houston de kínder a 12.º grado el sábado 19 de diciembre de 2026 a las 10 AM. Servicio por auto en Worsham Elementary, con Andre Thomas Law.",
        eyebrow: "Comunidad",
        titleLines: ["El Taller de Santa", "Entrega de Juguetes en Houston"],
        lede:
          "El sábado 19 de diciembre de 2026, Andre Thomas Law y Worsham Elementary regalarán juguetes a los niños de Houston. La entrega es por auto, en el frente de la escuela. Comienza a las 10 de la mañana y dura hasta que se acaben los juguetes.",
        name: "Entrega de Juguetes 2026",
        summary:
          "Una entrega gratuita de juguetes por auto para niños de kínder a 12.º grado, junto con Worsham Elementary en Hartwick Road. Sábado 19 de diciembre a las 10 AM.",
        notice: "Juguetes gratis para niños de Houston el sábado 19 de diciembre en Worsham Elementary.",
        whenWhereEyebrow: "Cuándo y dónde",
        whenWhereTitle: "Un sábado por la mañana, en el frente de la escuela.",
        facts: [
          { label: "Día", value: ["Sábado 19 de diciembre de 2026"] },
          {
            label: "Hora",
            value: ["Comienza a las 10:00 de la mañana", "Nos quedamos hasta que se acaben los juguetes"],
          },
          {
            label: "Lugar",
            value: [
              "Worsham Elementary, en el frente del plantel",
              "3007 Hartwick Rd",
              "Houston, TX 77093",
            ],
          },
          { label: "Para quién", value: ["Cualquier niño o niña de kínder a 12.º grado. Un juguete por niño."] },
          { label: "Costo", value: ["Gratis. Sin registro y sin papeleo."] },
        ],
        directions: "Abrir el mapa",
        flyerAlt:
          "Volante de El Taller de Santa, entrega de juguetes. Santa saluda desde una camioneta roja cargada de regalos. Sábado 19 de diciembre a las 10 AM, organizado por Andre Thomas Law y Worsham Elementary.",
        howEyebrow: "Cómo funciona",
        howTitle: "Tres cosas que debe saber antes de venir.",
        steps: [
          {
            title: "Quédese en su auto",
            body:
              "La entrega es por auto. Llegue al frente de Worsham Elementary, en 3007 Hartwick Road, y le llevamos el juguete a la ventanilla.",
          },
          {
            title: "Traiga a su hijo o hija",
            body:
              "Cada niño recibe un juguete, y el niño debe estar en el auto para recibirlo. Tenemos juguetes para todos los grados, de kínder a 12.º.",
          },
          {
            title: "Por orden de llegada",
            body:
              "No hay registro ni nada que comprobar. Su hijo no tiene que ser alumno de Worsham y usted no tiene que ser cliente de la firma. Entregamos los juguetes en el orden en que llegan los autos, hasta que se acaben.",
          },
        ],
        whyEyebrow: "Por qué lo hacemos",
        whyTitle: "Todo niño merece tener algo que abrir.",
        whyBody: [
          "Diciembre es un mes difícil para muchas familias de Houston. La renta y la comida no se toman vacaciones, y un juguete suele ser lo primero que un presupuesto apretado deja ir.",
          "Una escuela ya conoce a su vecindario, así que nos unimos a Worsham Elementary para hacerlo donde las familias ya están. Servimos a nuestra comunidad también fuera de la sala del tribunal, y esta es una manera más de hacerlo.",
        ],
        askEyebrow: "Preguntas",
        askTitle: "Pregúntenos, y avísele a un vecino.",
        askBody:
          "Si tiene alguna pregunta sobre la entrega de juguetes, llame a la oficina. Alguien le contesta. Y por favor comparta esta página con amigos y vecinos, para que todos los niños de nuestra comunidad puedan participar.",
        askCta: "Llame al 713-212-3003",
      },
    },
  },
];

/** The event with this localized slug, if the language has one. */
export const getEvent = (slug: string, lang: Lang): CommunityEvent | undefined =>
  events.find((e) => e.slug[lang] === slug);

export const getEventByKey = (key: string): CommunityEvent | undefined =>
  events.find((e) => e.key === key);

/** This language's flyer, whether the event has one piece of artwork or two. */
export const eventFlyer = (e: CommunityEvent, lang: Lang): EventImage | undefined =>
  e.flyer && ("src" in e.flyer ? e.flyer : e.flyer[lang]);

/** Local start and end as offset-bearing ISO strings, for `Event` markup. */
export const eventStart = (e: CommunityEvent) => `${e.date}T${e.start}:00${e.utcOffset}`;
export const eventEnd = (e: CommunityEvent) => `${e.date}T${e.end}:00${e.utcOffset}`;

/** Midnight at the end of the event day, so the page knows it is past. */
export const eventOver = (e: CommunityEvent, now = new Date()) =>
  now > new Date(`${e.date}T23:59:59${e.utcOffset}`);

/**
 * Whether the homepage should still be pointing at this event's recap: it
 * is over, it has one, and the year it happened in has not ended.
 */
export const recapCurrent = (e: CommunityEvent, now = new Date()) =>
  eventOver(e, now) &&
  Boolean(e.copy.en.recap) &&
  now < new Date(`${Number(e.date.slice(0, 4)) + 1}-01-01T00:00:00${e.utcOffset}`);

/** Newest first, which is the order the hub should read in. */
export const eventsByDate = () =>
  [...events].sort((a, b) => b.date.localeCompare(a.date));
