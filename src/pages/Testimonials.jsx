import huzaifaaImage from "../assets/testimonials/huzaifaa.jpg";
import shehnoorImage from "../assets/testimonials/shehnoor.jpg";
import tanzeelImage from "../assets/testimonials/tanzeel.jpg";
import mianKashifImage from "../assets/testimonials/mian-kashif.jpg";
import aliRazaImage from "../assets/testimonials/ali-raza.jpg";
import noumanAhmedImage from "../assets/testimonials/nouman-ahmed.jpg";
import hadiaImage from "../assets/testimonials/hadia.jpg";
import laibaImage from "../assets/testimonials/laiba.jpg";
import hajraImage from "../assets/testimonials/hajra-bibi.jpg";
import rajaFaizanImage from "../assets/testimonials/raja-faizan.jpg";
import basitImage from "../assets/testimonials/basit.jpg";

const testimonials = [
  {
    name: "Abdul Basit",
    role: "CEO, Encova Solutions",
    initials: "AB",
    image: basitImage,
    color: "#7c3aed",
    review: "Nuzhat is a highly professional and dependable content writer who consistently delivers quality work. She demonstrated excellent research skills, a strong understanding of the UK audience, and the ability to turn ideas into engaging, well-structured content. She was reliable with deadlines, receptive to feedback, and maintained a high standard throughout the project. I would confidently recommend Nuzhat to any business looking for a talented and committed content professional. It was a pleasure working with her.",
  },
  {
    name: "Tanzeel Ahmed",
    role: "Instructional Designer, Zones LLC",
    initials: "TA",
    image: tanzeelImage,
    color: "#7c3aed",
    review: "I'm happy to recommend Nuzhat as a content writer. Their ability to craft engaging and informative content is truly impressive. Their attention to detail, creativity, and dedication to delivering high-quality work make them an invaluable asset to any team.",
  },
  {
    name: "Mian Kashif Ahmed",
    role: "Assistant Director, 7th Sky Entertainment",
    initials: "MKA",
    image: mianKashifImage,
    color: "#7c3aed",
    review: "Nuzhat Qureshi is ridiculously efficient and a pleasure to work with. She understands target audiences and creates compelling content that stands out from the competition.",
  },
  {
    name: "Ali Raza",
    role: "Organic Marketing Expert, Gulf Digital",
    initials: "AR",
    image: aliRazaImage,
    color: "#7c3aed",
    review: "I wholeheartedly recommend Nuzhat as a creative content writer and scriptwriter. Her ability to craft engaging blog articles, social posts, and website copy consistently exceeds expectations.",
  },
  {
    name: "Nouman Ahmed",
    role: "Senior Video Editor, The Digital UK",
    initials: "NA",
    image: noumanAhmedImage,
    color: "#7c3aed",
    review: "I strongly endorse Nuzhat Qureshi. Her dedication to storytelling, paired with her diligent work ethic, makes her an invaluable addition to any team or project.",
  },
  {
    name: "Hadia Binte Aadil",
    role: "Project Manager, Wellstat",
    initials: "HBA",
    image: hadiaImage,
    color: "#7c3aed",
    review: "Working with Nuzhat Qureshi is an absolute delight. Her work ethic and project deliveries are exceptional, and she can elevate drafts to a professional level.",
  },
  {
    name: "Hajra Bibi",
    role: "Content & Brand Collaborator",
    initials: "HB",
    image: hajraImage,
    color: "#7c3aed",
    review: "Nuzhat brings clarity, consistency, and a strong sense of audience to every content brief. Her work makes brand communication sharper and more intentional.",
  },
  {
    name: "Raja Faizan Tanveer",
    role: "Digital Growth Collaborator",
    initials: "RFT",
    image: rajaFaizanImage,
    color: "#7c3aed",
    review: "Working with Nuzhat has been smooth and professional. She understands content direction quickly, communicates clearly, and brings a strategy-first approach.",
  },
  {
    name: "Shehnoor Ahmed Imran",
    role: "CEO, Shehnoor Marketing Agency",
    initials: "SAI",
    image: shehnoorImage,
    color: "#7c3aed",
    review: "Nuzhat consistently demonstrated exceptional expertise in her work and a strong commitment to delivering high-quality results. I highly recommend her for content and scriptwriting.",
  },
  {
    name: "Laiba Humayun",
    role: "Content Writer, Sunrise Solicitors",
    initials: "LH",
    image: laibaImage,
    color: "#7c3aed",
    review: "Nuzhat's creativity, attention to detail, and ability to craft compelling narratives truly set her apart. Her storytelling skills result in engaging content that resonates.",
  },
  {
    name: "Huzaifaa Anwar",
    role: "Co-Founder, VERAMOR FRAGRANCE",
    initials: "HA",
    image: huzaifaaImage,
    color: "#7c3aed",
    review: "Very hardworking and responsible resource, she does on time what she commits. Very useful resource. Nuzhat Qureshi would be asset to any team or project requiring top-notch content creation",
  },
];

function TestimonialCard({ t }) {
  return (
    <div className="relative bg-[#1e1b3a]/90 border border-[#7c3aed]/40 rounded-2xl p-6">
      {/* Big Quote Mark */}
      <span className="absolute top-4 right-5 text-5xl text-[#a855f7]/30 font-serif leading-none">"</span>

      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center overflow-hidden text-[#e8e0ff] font-bold text-lg flex-shrink-0"
          style={{ background: t.color }}
        >
          {t.image ? (
            <img src={t.image} alt={t.name} className="h-full w-full object-cover" />
          ) : (
            t.initials
          )}
        </div>
        <div>
          <p className="text-[#e8e0ff] font-bold text-sm">{t.name}</p>
          <p className="text-[#9d8ec0] text-xs mt-0.5">{t.role}</p>
        </div>
      </div>

      <p className="text-[#e8e0ff] text-sm leading-relaxed italic">"{t.review}"</p>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-gradient-to-br from-[#0d0720] via-[#1e1b3a] to-[#1e1b3a] py-16 px-6 md:px-16">
      <h2 className="text-center text-[#e8e0ff] text-4xl font-extrabold mb-3">
        Client Testimonials
      </h2>
      <p className="text-center text-[#9d8ec0] text-sm mb-12">
        Don't just take my word for it – hear from satisfied clients
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {testimonials.map((t, i) => (
          <TestimonialCard key={i} t={t} />
        ))}
      </div>
    </section>
  );
}
