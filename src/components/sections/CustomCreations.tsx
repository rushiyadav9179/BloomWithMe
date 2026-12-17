import { useVisibleAnimation } from '../../hooks/useVisibleAnimation';
import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { InstagramIcon } from '../icons/Icons';
import { BRAND } from '../../lib/constants';
import { TinyFlower, StarDoodle, HeartDoodle, DaisyDoodle, ThreadLine, DotPattern } from '../doodles/Doodles';

const customTags = [
  'Custom colors 🎨',
  'Mixed bouquets 🌸',
  'Raksha Bandhan sets',
  'Birthday gifts 🎂',
  'Room decor 🌿',
  'Anniversary blooms 💛',
  'Diwali gifts 🪔',
  'Personalized keychains',
  'Graduation gifts 🎓',
  'Friendship gifts',
  'Baby shower blooms 🌷',
  'Any occasion ✨',
];

export function CustomCreations() {
  const { animationRef, animationsEnabled } = useVisibleAnimation();
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [details, setDetails] = useState('');
  const [budget, setBudget] = useState('');
  const [copied, setCopied] = useState(false);

  function toggleTag(tag: string) {
    setCopied(false);
    setSelectedTags((current) =>
      current.includes(tag)
        ? current.filter((item) => item !== tag)
        : [...current, tag]
    );
  }

  const requestMessage = [
    'Hi Bloom With Me! I would love a custom creation.',
    selectedTags.length ? `Interested in: ${selectedTags.join(', ')}` : '',
    budget ? `Budget: ${budget}` : '',
    details.trim() ? `My idea: ${details.trim()}` : '',
  ].filter(Boolean).join('\n\n');

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(requestMessage);
      setCopied(true);
    } catch {
      setCopied(false);
      window.alert('Unable to copy automatically. Please copy the request preview manually.');
    }
  }
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="custom"
      data-section="custom-creations"
      ref={(node) => { ref.current = node; animationRef.current = node; }}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #fdf8f0 0%, #fef3c7 50%, #fce4ef 100%)' }}
    >
      {/* Decorative background flowers */}
      <motion.div
        className="absolute top-8 right-8 opacity-10"
        animate={animationsEnabled ? { rotate: 360 } : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 40, repeat: animationsEnabled ? Infinity : 0, ease: 'linear' }}
      >
        <TinyFlower size={120} petalColor="#f4c430" centerColor="#7c4a1e" />
      </motion.div>
      <motion.div
        className="absolute bottom-8 left-8 opacity-10"
        animate={animationsEnabled ? { rotate: -360 } : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 35, repeat: animationsEnabled ? Infinity : 0, ease: 'linear' }}
      >
        <DaisyDoodle size={100} petalColor="#fff" centerColor="#f4c430" />
      </motion.div>

      <div className="max-w-5xl mx-auto px-6 lg:px-10 relative z-10">

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <span
            className="inline-block font-handwritten text-lg text-[#7a9e7e] mb-3"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            let's create together 🌻
          </span>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl text-[#4a2c0a] leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Have something{' '}
            <em className="italic text-[#f97316]">in mind?</em>
          </h2>
          <DotPattern className="mx-auto mt-5" color="#f4c430" />
          <p className="font-sans text-base text-[#7c4a1e] max-w-lg mx-auto mt-6 leading-relaxed">
            Tell me your idea and let's turn it into something handmade.
            Every custom creation is made just for you — no two are ever alike.
          </p>
        </motion.div>

        {/* Tags cloud */}
        <motion.div
          className="flex flex-wrap gap-3 justify-center mb-14"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {customTags.map((tag, i) => (
            <motion.button
              key={tag}
              type="button"
              aria-pressed={selectedTags.includes(tag)}
              onClick={() => toggleTag(tag)}
              className={`font-sans text-sm px-4 py-2.5 rounded-full border-2 shadow-sm cursor-pointer transition-colors ${
                selectedTags.includes(tag)
                  ? 'bg-petal border-rose text-chocolate'
                  : 'bg-white/80 border-sunflower/30 text-chocolate hover:bg-petal/30'
              }`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            >
              {tag}
            </motion.button>
          ))}
        </motion.div>

        {/* CTA block */}
        <motion.div
          className="bg-white/80 backdrop-blur-sm rounded-3xl border border-rose/20 p-5 sm:p-10 lg:p-14 text-center relative shadow-xl shadow-rose/10"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {/* Corner decorations */}
          <div className="absolute top-4 left-4">
            <StarDoodle size={18} color="#f4c430" />
          </div>
          <div className="absolute top-4 right-4">
            <HeartDoodle size={18} color="#f9a8c9" />
          </div>
          <div className="absolute bottom-4 left-4">
            <TinyFlower size={20} petalColor="#f9a8c9" centerColor="#7c4a1e" />
          </div>
          <div className="absolute bottom-4 right-4">
            <DaisyDoodle size={20} petalColor="#fff" centerColor="#f4c430" />
          </div>

          <ThreadLine width={60} color="#7a9e7e" className="inline-block mb-4 opacity-60" />
          <p
            className="font-handwritten text-2xl text-[#f97316] mb-8"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Ready to bloom together? 🌸
          </p>

          <div className="max-w-xl mx-auto text-left space-y-5 mb-8">
            <div>
              <label htmlFor="custom-details" className="block text-sm font-semibold text-chocolate mb-2">
                Tell us about your dream creation
              </label>
              <textarea
                id="custom-details"
                rows={4}
                maxLength={1000}
                value={details}
                onChange={(event) => {
                  setDetails(event.target.value);
                  setCopied(false);
                }}
                placeholder="Your favourite flowers, colours, occasion or any special idea..."
                className="w-full rounded-2xl border border-rose/30 bg-white p-4 text-sm text-chocolate resize-y"
              />
              <p className="text-xs text-chocolate-light text-right mt-1">
                {details.length}/1000
              </p>
            </div>

            <div>
              <label htmlFor="custom-budget" className="block text-sm font-semibold text-chocolate mb-2">
                Your budget (optional)
              </label>
              <select
                id="custom-budget"
                value={budget}
                onChange={(event) => {
                  setBudget(event.target.value);
                  setCopied(false);
                }}
                className="w-full rounded-xl border border-rose/30 bg-white p-3.5 text-sm text-chocolate"
              >
                <option value="">Select your budget</option>
                <option value="Under ₹300">Under ₹300</option>
                <option value="₹300 - ₹500">₹300 - ₹500</option>
                <option value="₹500 - ₹1000">₹500 - ₹1000</option>
                <option value="Above ₹1000">Above ₹1000</option>
                <option value="Flexible">Flexible budget</option>
              </select>
            </div>

            {(selectedTags.length > 0 || details.trim() || budget) && (
              <div className="rounded-2xl bg-[#FFF9EF] border border-rose/20 p-4">
                <p className="text-sm font-semibold text-chocolate mb-2">
                  Your custom request
                </p>
                <p className="text-sm text-chocolate-light whitespace-pre-wrap break-words">
                  {requestMessage}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={copyRequest}
              className="flex items-center justify-center gap-2 bg-[#4a2c0a] text-[#fdf8f0] font-sans font-medium px-8 py-4 rounded-full hover:bg-[#7c4a1e] transition-all duration-300 text-base"
            >
              <MessageCircle size={18} />
              {copied ? 'Request Copied!' : 'Copy My Request'}
            </button>
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white text-[#4a2c0a] font-sans font-medium px-8 py-4 rounded-full border-2 border-[#f4c430]/50 hover:border-[#f97316] hover:bg-[#fde68a]/20 transition-all duration-300 text-base"
            >
              <InstagramIcon size={18} />
              Message on Instagram
            </a>
          </div>

          <p
            className="font-handwritten text-sm text-[#7c4a1e] mt-6"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            Copy your request, open Instagram and paste it into our chat. ✨
          </p>
        </motion.div>
      </div>
    </section>
  );
}
