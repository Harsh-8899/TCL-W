import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";
import { supabase } from '@/lib/customSupabaseClient';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Briefcase, Zap, Users, Target, GraduationCap, Sparkles, Star, ChevronRight, Upload, Send, DollarSign, Award } from 'lucide-react';

const Section = ({ children, id, className = '' }) => (
  <section id={id} className={`py-16 md:py-24 relative overflow-hidden ${className}`}>
    <div className="container mx-auto px-4">{children}</div>
  </section>
);

const SectionTitle = ({ children, subtitle, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, type: 'spring' }}
    viewport={{ once: true }}
    className={`text-center mb-12 md:mb-16 ${className}`}
  >
    <h1 className="text-4xl md:text-6xl font-black mb-4">
      <span className="neon-text-gradient">{children}</span>
    </h1>
    {subtitle && <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">{subtitle}</p>}
  </motion.div>
);

const BenefitCard = ({ icon, title, description, delay }) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, type: 'spring' }}
      viewport={{ once: true }}
      className="glass-effect p-6 rounded-2xl h-full neon-shadow"
    >
        <div className="w-12 h-12 flex items-center justify-center bg-purple-900/50 rounded-lg mb-4 text-purple-400">
            {icon}
        </div>
        <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
        <p className="text-gray-400">{description}</p>
    </motion.div>
);

const internshipRoles = [
    {
      title: "Sales Intern",
      positions: 2,
      salary: "₹30,000/month",
      bonus: "Up to ₹30,000",
      ctc: "₹10 LPA",
      fixed: "₹6.5 LPA",
      variable: "₹3.5 LPA",
      description: "Drive expansion and scalable projects for league growth. Manage community and college network development. Coordinate launches in new regions.",
      skills: ["Networking", "Strategic Thinking", "Teamwork"],
    },
    {
        title: "Web Developer Intern (Full Stack)",
        positions: 1,
        salary: "₹10,000/month",
        bonus: "Up to ₹5,000",
        ctc: "₹6.5 LPA",
        fixed: "₹5 LPA",
        variable: "₹1.5 LPA",
        description: "Design, develop, and maintain the league website and dashboards. Ensure seamless and responsive user experience on all devices. Build and integrate frontend and backend functions, develop and consume APIs.",
        skills: ["HTML, CSS, JS", "Node.js, Python, or Java", "SQL or NoSQL", "Git & API integration"],
    },
    {
      title: "Business Development Intern",
      positions: 2,
      salary: "₹10,000/month",
      bonus: "Up to ₹5,000",
      ctc: "₹6.5 LPA",
      fixed: "₹5 LPA",
      variable: "₹1.5 LPA",
      description: "Research and identify partnership and sponsorship opportunities. Support league expansion in new cities and districts. Build collaborations with local communities and college networks.",
      skills: ["Communication", "Negotiation", "Community Engagement"],
    },
    {
      title: "HR Intern",
      positions: 2,
      salary: "₹10,000/month",
      bonus: "Up to ₹5,000",
      ctc: "₹6.5 LPA",
      fixed: "₹5 LPA",
      variable: "₹1.5 LPA",
      description: "Manage recruitment pipelines and interviews. Support onboarding and documentation. Develop HR policies and foster team culture.",
      skills: ["People Orientation", "Organization", "Documentation"],
    },
    {
      title: "CEO Office Intern",
      positions: 1,
      salary: "₹10,000/month",
      bonus: "Up to ₹5,000",
      ctc: "₹6.5 LPA",
      fixed: "₹5 LPA",
      variable: "₹1.5 LPA",
      description: "Collaborate directly with founders on strategy and high-priority projects. Manage cross-team coordination and support data-driven decision-making.",
      skills: ["Analytical Thinking", "Ownership", "Multitasking"],
    },
    {
      title: "AI / Research Intern",
      positions: 2,
      salary: "₹10,000/month",
      bonus: "Up to ₹5,000",
      ctc: "₹6.5 LPA",
      fixed: "₹5 LPA",
      variable: "₹1.5 LPA",
      description: "Work on AI player analytics and prediction models. Research and design advanced AI/ML models including deep learning and computer vision. Develop end-to-end ML and AI pipelines.",
      skills: ["Python (TensorFlow, PyTorch)", "Data Handling", "Model Development", "AI/ML Pipelines"],
    },
  ];


const ApplicationForm = () => {
    const { toast } = useToast();
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', linkedin: '', portfolio: '', resume: null, role: '', college: '', course: '', city: '', currentAddress: '', permanentAddress: '', experience: '', additionalInfo: '' });
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [fileName, setFileName] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData(prev => ({ ...prev, resume: file }));
            setFileName(file.name);
        }
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.phone || !formData.role || !formData.resume) {
            toast({ title: "Incomplete Form", description: "Please fill all required fields and upload your resume.", variant: "destructive" });
            return;
        }
        setIsLoading(true);

        try {
            // 1. Upload resume to Supabase Storage
            const fileExt = formData.resume.name.split('.').pop();
            const newFileName = `${Date.now()}_${Math.random().toString(36).substring(2)}.${fileExt}`;
            const { error: fileError } = await supabase.storage
                .from('career-resumes')
                .upload(newFileName, formData.resume);

            if (fileError) throw fileError;
            
            const { data: urlData } = supabase.storage.from('career-resumes').getPublicUrl(newFileName);
            const resumeUrl = urlData.publicUrl;

            // 3. Insert application data into the database
            const { error: dbError } = await supabase.from('career_applications').insert([
                {
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone,
                    linkedin_url: formData.linkedin,
                    portfolio_url: formData.portfolio,
                    resume_url: resumeUrl,
                    applying_for: formData.role,
                    college_university: formData.college,
                    course: formData.course,
                    current_city: formData.city,
                    current_address: formData.currentAddress,
                    permanent_address: formData.permanentAddress,
                    experience: formData.experience,
                    additional_info: formData.additionalInfo
                }
            ]);

            if (dbError) throw dbError;

            setIsSubmitted(true);
        } catch (error) {
            console.error("Submission Error:", error);
            toast({ title: "Submission Error", description: `Could not submit your application: ${error.message}`, variant: "destructive" });
        } finally {
            setIsLoading(false);
        }
    };
    
    if (isSubmitted) {
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center glass-effect rounded-2xl p-8 neon-shadow"
          >
            <h3 className="text-3xl font-bold text-white mb-4">Application Submitted!</h3>
            <p className="text-gray-300 mb-6">Thank you for applying. We've received your application and will be in touch if your profile matches our requirements.</p>
          </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: 'spring' }}
            viewport={{ once: true }}
            className="glass-effect rounded-2xl p-6 md:p-8 neon-shadow"
        >
            <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" name="name" placeholder="Full Name *" value={formData.name} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" required />
                    <input type="email" name="email" placeholder="Email *" value={formData.email} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" required />
                    <input type="tel" name="phone" placeholder="Phone Number *" value={formData.phone} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" required />
                    <select name="role" value={formData.role} onChange={handleInputChange} required className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-500">
                        <option value="" className="text-gray-500">Select Role *</option>
                        {internshipRoles.map(role => <option key={role.title} value={role.title}>{role.title}</option>)}
                    </select>
                    <input type="text" name="college" placeholder="College/University Name" value={formData.college} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                    <input type="text" name="course" placeholder="Course/Degree" value={formData.course} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                    <input type="text" name="city" placeholder="Current City" value={formData.city} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                    <input type="text" name="currentAddress" placeholder="Current Full Address" value={formData.currentAddress} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                    <input type="text" name="permanentAddress" placeholder="Permanent Address" value={formData.permanentAddress} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                    <input type="url" name="linkedin" placeholder="LinkedIn Profile URL" value={formData.linkedin} onChange={handleInputChange} className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                    <input type="url" name="portfolio" placeholder="Portfolio/GitHub URL" value={formData.portfolio} onChange={handleInputChange} className="md:col-span-2 w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" />
                    <textarea name="experience" placeholder="Tell us about your relevant experience..." value={formData.experience} onChange={handleInputChange} className="md:col-span-2 w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" rows="3"></textarea>
                    <textarea name="additionalInfo" placeholder="Anything else you'd like us to know?" value={formData.additionalInfo} onChange={handleInputChange} className="md:col-span-2 w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500" rows="3"></textarea>
                </div>
                <div className="md:col-span-2">
                    <label htmlFor="resume-upload" className="w-full p-3 rounded-lg bg-white/10 border-2 border-dashed border-white/30 text-gray-400 cursor-pointer flex items-center justify-center">
                        <Upload className="mr-2 h-5 w-5"/>
                        <span>{fileName || 'Upload Your Resume * (.pdf, .doc)'}</span>
                    </label>
                    <input id="resume-upload" type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="hidden" />
                </div>
                <Button type="submit" size="lg" className="w-full neon-gradient text-lg font-bold py-4 mt-4 pulse-glow" disabled={isLoading}>
                    <Send className="mr-2 h-5 w-5"/> {isLoading ? 'Submitting...' : 'Submit Application'}
                </Button>
            </form>
        </motion.div>
    );
};


const CareersPage = () => {
    const scrollToApply = () => {
        document.getElementById('apply').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Helmet>
                <title>Careers | Turbo Cricket League</title>
                <meta name="description" content="Join Turbo Cricket League! We're hiring interns for a 6-month program with PPO opportunities. Apply now and build the future of sports-tech in India." />
            </Helmet>

            <main>
                <Section id="hero-careers" className="min-h-[70vh] flex items-center justify-center text-center">
                    <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
                    <SectionTitle
                        subtitle="We're building India’s fastest-growing sports-tech platform, revolutionizing grassroots cricket with AI and digital innovation. Join our 6-month internship program with PPO opportunities.">
                        Build the Future of Cricket
                    </SectionTitle>
                </Section>

                <Section id="why-join" className="bg-black/20">
                    <SectionTitle>Why Join The League?</SectionTitle>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <BenefitCard icon={<Star size={24}/>} title="Direct Mentorship" description="Work directly with founders and industry experts, gaining high-level visibility." delay={0.1} />
                        <BenefitCard icon={<Briefcase size={24}/>} title="National-Level Projects" description="Contribute to impactful projects that are shaping the future of cricket in India." delay={0.2} />
                        <BenefitCard icon={<Zap size={24}/>} title="Advanced Tech Access" description="Utilize national coaches, training resources, and our cutting-edge analytics tools." delay={0.3} />
                        <BenefitCard icon={<Target size={24}/>} title="High-Growth Path" description="Thrive in a dynamic startup environment with a clear path to a full-time offer." delay={0.4} />
                    </div>
                </Section>
                
                <Section id="eligibility">
                    <SectionTitle>General Eligibility Criteria</SectionTitle>
                    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
                        <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{delay:0.1}} className="glass-effect p-6 rounded-lg neon-shadow">
                            <GraduationCap className="mx-auto h-12 w-12 text-blue-400 mb-4" />
                            <h3 className="text-xl font-bold">Academic Excellence</h3>
                            <p className="text-gray-400 mt-2">Minimum 80% in 10th & 12th grades. <br/> Minimum 65% in Bachelor’s & Master’s degree.</p>
                        </motion.div>
                        <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{delay:0.2}} className="glass-effect p-6 rounded-lg neon-shadow">
                             <Sparkles className="mx-auto h-12 w-12 text-pink-400 mb-4" />
                            <h3 className="text-xl font-bold">Key Skills & Passion</h3>
                            <p className="text-gray-400 mt-2">Strong communication, problem-solving, and teamwork skills. Passion for sports, tech, or startups is a plus!</p>
                        </motion.div>
                    </div>
                </Section>
                
                <Section id="roles" className="bg-black/20">
                    <SectionTitle>Internship Opportunities</SectionTitle>
                    <Accordion type="single" collapsible className="w-full max-w-5xl mx-auto">
                        {internshipRoles.map((role, index) => (
                        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }} key={role.title}>
                          <AccordionItem value={`item-${index}`} className="glass-effect rounded-xl mb-4 border-b-0 neon-shadow overflow-hidden">
                            <AccordionTrigger className="p-6 text-left hover:no-underline">
                              <div className="flex justify-between items-center w-full">
                                <span className="text-lg md:text-xl font-bold text-white">{role.title}</span>
                                <span className="text-sm text-gray-400 font-normal hidden md:inline">{role.positions} Position(s)</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="p-6 pt-0">
                              <p className="text-gray-300 mb-6">{role.description}</p>
                              <div className="flex flex-wrap gap-2 mb-6">
                                {role.skills.map(skill => <span key={skill} className="bg-purple-900/50 text-purple-300 text-xs font-semibold px-2 py-1 rounded-full">{skill}</span>)}
                              </div>
                              
                              <div className="grid md:grid-cols-2 gap-6 border-t border-white/10 pt-6">
                                <div className="space-y-3">
                                  <h4 className="font-bold text-base text-white flex items-center"><DollarSign className="w-5 h-5 mr-2 text-green-400"/>Internship Compensation</h4>
                                  <div className="pl-7">
                                      <p className="font-bold text-white">{role.salary}</p>
                                      <p className="text-xs text-gray-400">Stipend</p>
                                  </div>
                                   <div className="pl-7">
                                      <p className="font-bold text-white">{role.bonus}</p>
                                      <p className="text-xs text-gray-400">Performance Bonus</p>
                                  </div>
                                </div>
                                <div className="space-y-3">
                                    <h4 className="font-bold text-base text-white flex items-center"><Award className="w-5 h-5 mr-2 text-yellow-400"/>Full-Time Opportunity (PPO)</h4>
                                     <div className="pl-7">
                                      <p className="font-bold text-white">{role.ctc}</p>
                                      <p className="text-xs text-gray-400">Total CTC</p>
                                  </div>
                                  <div className="pl-7">
                                      <p className="font-bold text-white">{role.fixed} (Fixed) + {role.variable} (Variable)</p>
                                      <p className="text-xs text-gray-400">Pay Structure</p>
                                  </div>
                                </div>
                              </div>

                               <Button onClick={scrollToApply} className="w-full md:w-auto mt-6 neon-gradient pulse-glow">Apply For This Role <ChevronRight className="h-4 w-4 ml-2"/></Button>
                            </AccordionContent>
                          </AccordionItem>
                        </motion.div>
                        ))}
                    </Accordion>
                </Section>
                
                <Section id="apply">
                    <SectionTitle>Apply Now</SectionTitle>
                    <div className="max-w-4xl mx-auto">
                        <ApplicationForm />
                    </div>
                </Section>
            </main>
        </motion.div>
    );
};

export default CareersPage;