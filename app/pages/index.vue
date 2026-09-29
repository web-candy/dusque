<script setup>
const pageMeta = {
  robots: "all",
  title: "Electronic Dance Music, Rave, House and Techno-Funk",
  canonical: "",
  description:
    "Dusque an original band playing dance music from trance and rave to house with a techno funk edge..its dancey and got samples in it.",
  keywords:
    "Roland Alderson, Lynda Alderson, Derek Vann, James Crockett, Dave Dorrell, Brenda Tuohy, sf control, bpm tv show 90s, techno, funk Dusque, sf control, festival, exodus, channel 4, the roadmender, the rock garden, the wheatsheaf, dunstable",
};
const welcome = ref([
  {
    name: "dusque back to sf control a history",
    url: "/gear/",
    urlText: "",
    src: "pick-up.jpg",
    alt: "Dusque in a Fun pck-up",
    text: "Dusque in a Felicia Fun Pick-up 2026",
  },
    {
    name: "2012",
    url: "/gear/",
    urlText: "",
    src: "pav-2012-derek1.jpg",
    alt: "Dusque at pav live 2012 (Derek Vann)",
    text: "Dusque at pav live 2012 (Derek Vann)",
  },
  {
    name: "",
    url: "/gear/",
    urlText: "",
    src: "pav-2012-1.jpg",
    alt: "Dusque at pav live 2012 (Derek and Roland)",
    text: "Dusque at pav live 2012 (Derek Vann and Roland Alderson)",
  },
  {
    name: "",
    url: "/gear/",
    src: "pav-2012-lynda-2.jpg",
    alt: "Dusque at pav live 2012 Lynda",
    text: "Dusque at pav live 2012 Lynda Alderson",
  },
  {
    name: "",
    url: "/gear/",
    urlText: "",
    src: "pav-2012-lynda.jpg",
    alt: "Dusque at pav live 2012 Lynda",
    text: "Dusque at pav live 2012 Lynda Alderson",
  },
  {
    name: "",
    url: "/gear/",
    urlText: "",
    src: "eastwood_controlroom.jpg",
    alt: "dusque at eastwood recording",
    text: "Dusque @ Eastwood Studios",
  },
  {
    name: "",
    url: "/gear/",
    urlText: "see gear",
    src: "EastEndValleyFestival2009-roland.jpg",
    alt: "Roland Alderson and TNT Sound System",
    text: "Roland Alderson - Dusque ",
  },
  {
    name: "",
    url: "/gear/",
    urlText: "see gear",
    src: "EastEndValleyFestival2009-lynda.jpg",
    alt: "Lynda with Status Bass and TNT Sound System",
    text: "Lynda Alderson - Dusque",
  },
  {
    name: "2009 - Festivals",
    url: "/gear/",
    urlText: "",
    src: "EastEndValleyFestival2009-dusque.jpg",
    alt: "dusque @ East End Valley Festival 2009",
    text: "Dusque @ East End Valley Festival 2009 - Thanks to Gary (TNT) and Robbie (Garooba) for getting us sorted at East End Valley Festival it's too loud I can't hear myself shout!....... what? :)",
  },
  {
    name: "",
    url: "/gear/",
    urlText: "",
    src: "para_EastEndValley_2009.jpg",
    alt: "Para @ East End Valley Festival",
    text: "Para @ East End Valley Festival",
  },
  {
    name: "",
    url: "/gear/",
    urlText: "",
    src: "EastEndValleyFestival2009-bo.jpg",
    alt: "Bo @ East End Valley Festival",
    text: "Bo @ East End Valley Festival",
  },
  {
    name: "",
    url: "/gear/",
    urlText: "",
    src: "EastEndValleyFestival2009-mel-mikee.jpg",
    alt: "Garooba Tent",
    text: "Mel and Mikee",
  },
  {
    name: "",
    url: "https://technotic.co.uk/all-designs/dusque-logo/",
    urlText: "(technotic) dusque-logo t shirt",
    src: "dusque-logo.jpg",
    alt: "dusque logo t shirt 2008",
    text: "dusque logo t shirt 2008",
  },
  {
    name: "",
    url: "/gear/",
    urlText: "",
    src: "pav_raz.jpg",
    alt: "Roland Alderson at PavLive 08",
    text: "PavLive charity gig nov 2008",
  },
  {
    name: "",
    url: "/raver/",
    urlText: "more images",
    src: "rave-01a.jpg",
    alt: "Exodus - Clophill Sandpit '97",
    text: "Exodus - Clophill Sandpit '97",
  },
  {
    name: "1993",
    url: "/gear/",
    urlText: "",
    src: "barnet-flyer-1993.jpg",
    alt: "SF Control flyer for gigs in London",
    text: "SF Control flyer for gigs 1993",
  },
  {
    name: "",
    url: "https://alien-industries.com/ai-deadcore/",
    urlText: "alien-industries deadcore t shirt",
    src: "deadcore-93.png",
    alt: "deadcore 93 tshirt",
    text: "the new deadcore 93 rave t shirt",
  },
  {
    name: "SF control inteviewed on Channel 4 Music Program BPM tv show 90s",
    url: "/video/",
    urlText: "see video",
    src: "sf-control-on-BPM-2.jpg",
    alt: "sf-control on BPM with Dave Dorrell bpm tv show 90s",
    text: "(music sf-control &copy; 1993)",
    news: [
      // news details
      {
        para: "With the release of <strong>Deadcore</strong> on white label in 1993, SF-Control were interviewed by <strong>Dave Dorrell</strong> of M/A/R/R/S <strong>Pump Up The Volume</strong> fame, on UK television's <strong>Channel 4</strong> dance music program <strong>BPM</strong>, the program was recorded at <strong>The Roadmender</strong> nightclub in Northampton and <strong>Deadcore</strong> video played - is hardcore dead or what!",
      },
    ],
  },
  {
    name: "Group progammed for big success",
    url: "/gear/",
    urlText: "",
    src: "control-90.jpg",
    alt: "SF Control are :Lynda & Roland Alderson; Derek Vann",
    text: "SF Control are Lynda & Roland Alderson; Derek Vann",
    news: [
      // news details
      {
        para: "A COMPUTER program provided the ideal name for a new band who have just released their first single.",
      },
      {
        para: "SF-Control, alias Lynda and Roland Alderson and Derek Vann (pictured) are hoping the double A-side single will secure them a recording deal.",
      },
      {
        para: "SF-Control are relatively young, formed at the end of 1989, but already its original material is going down well. Band member Lynda, describes the group's sound as being a mixture of rock, pop and dance music. She plays bass  and programmes the drum machine while husband Roland plays synthesizer and Leicester-based Derek adds the vocals and guitar.",
      },
      {
        para: "Despite the obvious electronic input, Linda is at pains to point out that the band is not just another synthesizer group. And she adds: No-one has yet been able to pin us down to sounding  like any one group - we hope we are creating our own sound. SF-Control's single, Sirens / His Master's Ways. will be available free when the group launches it at Esquires night club in Bedford on Sunday June 23.",
      },
    ],
    small: "Dunstable Gazette June 20,1990.",
  },
  {
    name: "SF's sounds are just out of this world",
    url: "/gear/",
    urlText: "",
    src: "control-90-3.jpg",
    alt: "SF Control are out of this world",
    text: "SF Control are Lynda & Roland Alderson; Derek Vann",
    news: [
      // news details
      {
        para: "THERE'S no stopping local band SF-Control now they're back on the music scene and making a bid for the top.",
      },
      {
        para: "For after five years off the stage and away from the limelight, Lynda and Roland Alderson and Derek Vann are suffering withdrawal symptoms, and even more eager to keep going. SF-Control, a rock/pop band resembling a cross between early Duran Duran and Yes, were forced to split because one member lived in Scotland and the traveling tore them apart. ",
      },
      {
        para: "Now they're back in full wing and full rhythm and have just pressed  their first record - a double A-side called The Sirens and His Masters Ways. We're really working hard and putting a lot of time into it this time, If people had been indifferent to our music. I don't think we would have bothered. said 28-year-old Lynda.",
      },
      {
        para: "But so many people have said they really like our stuff, it's really given us the drive to make it big. If you would like to sample some of SF-Control's sounds, you can buy their new record at their gigs. The next one is Esquires, Greyfriars, Bromham Road, Bedford on June 23.  They play the Lady Owen Arms in Islington on July 14 and  The Rock Garden in Covent Garden on July 21.",
      },
    ],
    small: "The Citizen June 21 1990.",
  },
  {
    name: "High hopes for busy band",
    url: "/gear/",
    urlText: "",
    src: "control-90-2.jpg",
    alt: "SF Control High hopes",
    text: "SF Control are Lynda & Roland Alderson; Derek Vann",
    news: [
      // news details
      {
        para: "A NEW band is aiming to top the charts with the release of a first single.",
      },
      {
        para: "The record will mean excitement for both the band, SF-Control, and its record producers, The Grid Studios, in Luton. The single, a double 'A' release called Sirens/His Masters Ways will be the studio's first, on its new record label, and comes out on Saturday. There are three band members, all in their late twenties. Roland plays synthesizers Lynda plays the bass and Derek is the guitarist/singer. The band members write all their own material and all three are song writers.",
      },
      {
        para: "Talking about the music, Lynda who works at Rothamsted Experimental Station in Harpenden said: The controlling power bass and hardcore dance electronic drums provide drive to vicious guitar and moody vocals ,synths flood and spin a hypnotic web of dreams. She added: Some people have said we're a little bit like early Duran Duran, Pink Floyd an Genesis.",
      },
      {
        para: "Their main influences stem from Indie bands such as New Order and  they believe that the best way to achieve things in the music world is to take notice of other up and coming bands. Lynda said:  We go to lots of other gigs. which we believe keeps us in touch with what's going on. The band scene is competitive, but in a friendly way. SF-Control was first set up five years ago when the band also had a drummer. They have a number of gigs coming up to launch the single. ",
      },
    ],
    small: "By SAM WARD",
  },
  {
    name: "",
    url: "/gear/",
    urlText: "",
    src: "grid-single.jpg",
    alt: "SF Control - HMW on the Grid record label",
    text: "SF Control - HMW on the Grid record label",
  },
  {
    name: "Carnival gives groups their chance to shine",
    url: "/gear/",
    urlText: "",
    src: "control-83.jpg",
    alt: "SF Control at Luton Carnival",
    text: "* SF-Control are : back Lynda Orbell; middle Roland Alderson; left Dave Stewart; right; Derek Vann. (Picture by Jensen Photographic)",
    news: [
      // news details
      {
        para: "And the line-up which will play in the car park under the flyover at Chapel Street is drawn from just about the widest possible spectrum of modern music. The bands who have been recruited by Paul Jolly of Luton Arts Centre are Skyjuice, Click Click, SF-Control, Madrigal and Turkish Delight.",
      },
      {
        para: "Paul of course will be playing as saxophonist for Skyjuice. One of Luton's favorite bands. Skyjuice started as a lovers' rock outfit but while reggae still plays a big part in influencing the music, the band have developed their own style over the years. Paul will be joined by guitarist Colin Land, bassist John Boyle, drummer Martin Norton, percussionist and toaster Mick Davis and, hopefully the new vocalist for whom Skyjuice have been advertising. One of the area's newest bands is Turkish Delight. The festival will be one of the first gigs the band will play although they were on the road for a couple of years with different line-ups as the Statics.",
      },
      {
        para: "There line-up is Eric on guitar, Dennis on drums, Dave Hannah bass synth and Lol on keyboards and vocals. At the moment, Turkish Delight are still writing material and working towards a style of there own. Lol won't be the only girl in the line-up; Lynda Orbel, 22 is the bass player for SF^Control. Lynda comes from Dunstable and works at Don Larking's Studio in Luton, is joined by guitarist and vocalist Derek Vann, 22, from Leicester who is an insurance salesman; drummer Dave Stewart, 27, a Glaswegian who is a computer programmer and Roland Alderson, 25, who is a freelance graphic designer. The band evolved about four months ago from a combination of the Roarr, Jo Lystroda, Galaxy and Personal Column. Lynda said that SF^Control should have been called TF Control  after a computer program being worked on by Dave. but when Roland came to design the logo, the band reckoned SF looked better!.",
      },
      {
        para: "Said Lynda: Now everybody thinks we're something to do with Science Fiction but as we call our music New Rock it's worked out well. The band draw from there own influences- Roland likes any synth music. Lynda Human League and some jazz funk, Derek some 60's sounds and Dave Squeeze and Dire Straits. They add there own touches to the music and - voila! - there's  SF^Control! Brother's Derek and Adrian Smith, also known as Click Click, will be providing synthesizer music with the help of a tape machine. But anybody expecting music in the Tears For Fears mode is going to be disappointed. Said Derek, who is the drummer: Our music is not soft, wet, wimpy and safe. We are trying to head synthesizer music forward and not backward as so many band seem to be doing. As well as making music. Derek also provides it. He and a friend Rick take over Doubles in Park Street each Saturday night to run the Stingray Club.",
      },
      {
        para: "It's not a disco as such- The dance floor is small and we're not dependant on dancing for entertainment, says Derek- but a place where people can come together to listen to music- from Cabaret Voltaire to T.Rex - or just talk if they want.There are even two rooms set aside with noting but tables and chairs where people can go purely to talk. The hard rock side of the festival will be provided by Madrigal, who started life as one half of the now defunct Dying Sun. Drummer Mark Compton and bassist Paul Meaton have been joined  by guitarist Paul Fittes and vocalist John Nicholson, while keyboardist Amanda Daines is currently on trial. Said Mark: We played our first gig at the Wheatsheaf recently and it was a bit of a disaster. Paul's bass went wrong and he had to sit it out while the rest of us played on. But the crowd were very sympathetic. We were only half as good as we can be but we'll be OK on Monday",
      },
    ],
    small: "by Denis O'Donoghue - The Leader May 6 1983.",
  },

  {
    name: "Beyond Control!",
    url: "/gear/",
    urlText: "",
    src: "control-83.jpg",
    alt: "SF Control at Luton Carnival",
    text: "* SF-Control are : back Lynda Orbell; middle Roland Alderson; left Dave Stewart; right; Derek Vann. (Picture by Jensen Photographic)",
    news: [
      // news details
      {
        para: "DISTANCE, they say, lends enchantment- but not if you live in Leicester and the band for which you play is based in Luton area.",
      },
      {
        para: "That's the problem facing SF-Control, one of the bright new bands in the local scene. Singer/guitarist Derek Vann, who is an insurance salesman in Leicester, is finding the distance too much and is reluctantly having to quit the group. Nett result? The other members- bassist Lynda Orbell, synth player  Roland Alderson and drummer Dave Stewart - are on the look out for a replacement. ",
      },
      {
        para: "Said Lynda: We're doing two or three gigs with Derek but then we'll need a replacement. Whoever we get, it would help if they could write the lyrics. Lynda added that SF-Control - who were formed at the beginning of the year out of the remains of the Roarr, Jo Lystroda, Galaxy and Personal Column - are popular rock-based, synth-oriented band - definitely not heavy rock. The members write their own material an if you think you are suitable replacement for Derek, Phone either Dave or Roland. Meanwhile, you can see SF Control at the Cottars, Marsh Farm, on November 27, and the Wheatsheaf, Dunstable the next day.",
      },
    ],
    small: "The Leader November 10 1983.",
  },
  {
    name: "Start",
    url: "/gear/",
    urlText: "",
    src: "control-83-2.jpg",
    alt: "1983 - SF Control practice at 33 Luton Arts Centre",
    text: "1983 - SF Control (Dave Stewart, Lynda Alderson, Derek Vann & Roland Alderson) practice at Luton Arts Centre",
  },
]);
</script>
<template>
  <PageLayout :pageMeta="pageMeta">
    <template v-slot:pageMid>
      <div class="mx-auto w-full items-center justify-between pt-20" ref="top">
        <div
          class="mx-auto items-center justify-between lg:w-2/6 sm:w-3/6 w-4/6"
        >
          <NuxtLink to="/">
            <img src="/assets/images/dusque_.svg" alt="dusque" title="dusque" />
          </NuxtLink>
        </div>
        <h1
          class="font-display sm:text-5xl text-3xl text-dusque-red text-center py-11 px-2"
        >
          specializing in dance music for today &amp; the future
        </h1>

        <div class="bg-neutral-900 text-neutral-100 text-xl mb-4">
          <h2 class="font-display text-3xl px-2 text-center"></h2>
          <a :href="/gear/">
            <NuxtImg
              class="w-full"
              src="/dusqueData/img/watford-2014-dusque-2.jpg"
              alt="Dusque at Watford"
              title="Dusque at Watford"
              width="870"
              height="377"
              loading="lazy"
            />
          </a>
        </div>
        <div class="bg-neutral-900 text-neutral-100 ext-xl mb-4">
          <iframe
            scrolling="no"
            class="w-45 mx-auto h-10"
            src="https://bandcamp.com/band_follow_button_classic/2954371049"
          ></iframe>
        </div>

        <div class="bg-neutral-900 text-neutral-100 mb-4 px-4 py-5">
          <div class="mx-auto max-w-4xl space-y-6 text-center">
            <section>
              <p class="text-lg leading-relaxed text-neutral-100">
                Dusque is an original dance act blending trance, rave, house and
                techno-funk into a high-energy live sound. Built around synths,
                bass, samples and club-ready grooves, the project brings
                together classic electronic influences with a modern,
                festival-friendly pulse.
              </p>
            </section>
          </div>
        </div>

        <div>
          <div v-for="pic in welcome" :key="pic.id">
            <div class="bg-neutral-900 text-neutral-100 text-xl mb-4">
              <h2 class="font-display text-3xl px-2 text-center">
                {{ pic.name }}
              </h2>
              <a :href="pic.url">
                <NuxtImg
                  class="w-full"
                  :src="'/dusqueData/img/' + pic.src"
                  :alt="pic.alt"
                  :title="pic.alt"
                  width="870"
                  height="377"
                  loading="lazy"
                />
              </a>
              <a
                class="inline-block h-10 px-4 py-1 w-auto rounded-full border-2 hover:bg-black hover:border-dusque-yellow border-dusque-red bg-dusque-red p-0 text-dusque-yellow active:bg-black active:border-dusque-yellow focus:bg-black focus:border-dusque-yellow cursor-pointer text"
                v-if="pic.urlText"
                :href="pic.url"
                >{{ pic.urlText }}</a
              >
              <div class="pb-6 pt-1 px-2"><p v-html="pic.text"></p></div>
            </div>
            <div
              v-if="pic.news"
              class="pb-6 pt-1 px-2 bg-neutral-700 text-neutral-100 text-lg text-justify"
            >
              <p
                v-for="report in pic.news"
                :key="report.id"
                v-html="report.para"
              ></p>
              <p class="text-sm text-dusque-yellow" v-html="pic.small"></p>
            </div>
          </div>
          <div class="pic">
            <p>
              <br />
            </p>
          </div>
        </div>
      </div>
    </template>
  </PageLayout>
</template>
