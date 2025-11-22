
import React, { useState, useEffect } from 'react';
import { Post, Language, MediaType, Category, SoundProfile } from './types';
import { INITIAL_POSTS, UI_LABELS, DEFAULT_CATEGORIES } from './constants';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import PostCard from './components/PostCard';
import UploadModal from './components/UploadModal';
import Particles from './components/Particles'; // New
import Footer from './components/Footer'; // New
import { Plus, Trash2, Lock, ShieldAlert, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { playClickSfx, playHoverSfx, playDeleteSfx } from './utils/audio';

// Simple ID generator
const generateId = () => Math.random().toString(36).substr(2, 9);

const ADMIN_CODE = "111444";

export default function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [language, setLanguage] = useState<Language>(Language.FR);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  
  // Sound Settings
  const [soundProfile, setSoundProfile] = useState<SoundProfile>(SoundProfile.TYPEWRITER);

  // Admin & Avatar State
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [adminInput, setAdminInput] = useState("");
  const [adminError, setAdminError] = useState(false);
  const [avatar, setAvatar] = useState<string>("https://api.dicebear.com/9.x/notionists/svg?seed=Y&backgroundColor=131516");

  // Load Initial Data
  useEffect(() => {
    const stored = localStorage.getItem('noir_showcase_posts');
    if (stored) {
        try {
            const parsed = JSON.parse(stored);
            setPosts(parsed.length > 0 ? parsed : INITIAL_POSTS as Post[]);
        } catch {
            setPosts(INITIAL_POSTS as any);
        }
    } else {
        setPosts(INITIAL_POSTS as any);
    }

    const storedCats = localStorage.getItem('noir_categories');
    if (storedCats) {
        try {
            setCategories(JSON.parse(storedCats));
        } catch {
            setCategories(DEFAULT_CATEGORIES);
        }
    } else {
        setCategories(DEFAULT_CATEGORIES);
    }

    const storedAvatar = localStorage.getItem('noir_avatar');
    if (storedAvatar) setAvatar(storedAvatar);
    
    const sessionAdmin = sessionStorage.getItem('noir_admin_session');
    if (sessionAdmin === 'true') setIsAdmin(true);

    const storedSound = localStorage.getItem('noir_sound_profile');
    if (storedSound) setSoundProfile(storedSound as SoundProfile);
  }, []);

  // Persistence
  useEffect(() => {
    if (posts.length > 0) localStorage.setItem('noir_showcase_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    if (categories.length > 0) localStorage.setItem('noir_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
      localStorage.setItem('noir_avatar', avatar);
  }, [avatar]);

  useEffect(() => {
    localStorage.setItem('noir_sound_profile', soundProfile);
  }, [soundProfile]);

  const handleAdminLogin = (e: React.FormEvent) => {
      e.preventDefault();
      if (adminInput === ADMIN_CODE) {
          playClickSfx();
          setIsAdmin(true);
          sessionStorage.setItem('noir_admin_session', 'true');
          setIsAdminModalOpen(false);
          setAdminInput("");
          setAdminError(false);
      } else {
          playDeleteSfx(); // Error sound
          setAdminError(true);
          setAdminInput("");
      }
  };

  const handleAdminLogout = () => {
      playDeleteSfx();
      setIsAdmin(false);
      sessionStorage.removeItem('noir_admin_session');
  };

  const handleUpload = (newPostData: Omit<Post, 'id' | 'createdAt'>) => {
    const newPost: Post = {
      ...newPostData,
      id: generateId(),
      createdAt: Date.now(),
    };
    setPosts(prev => [newPost, ...prev]);
  };

  const handleDeletePost = (postId: string) => {
    if (confirm('CONFIRM DELETION?')) {
        playDeleteSfx();
        setPosts(prev => prev.filter(p => p.id !== postId));
        if (selectedPost?.id === postId) {
            setSelectedPost(null);
        }
    }
  };

  const handleAddCategory = (name: string) => {
    const slug = name.toLowerCase().replace(/\s+/g, '-');
    if (categories.some(c => c.slug === slug)) return;

    const newCat: Category = {
        id: generateId(),
        slug,
        label: {
            [Language.FR]: name,
            [Language.EN]: name,
            [Language.ZH]: name
        }
    };
    setCategories(prev => [...prev, newCat]);
    setActiveCategory(slug);
  };

  const handleDeleteCategory = (categoryId: string) => {
      if (confirm('DELETE TAG?')) {
        const catToDelete = categories.find(c => c.id === categoryId);
        setCategories(prev => prev.filter(c => c.id !== categoryId));
        if (catToDelete && activeCategory === catToDelete.slug) {
            setActiveCategory('all');
        }
      }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          playClickSfx();
          const reader = new FileReader();
          reader.onloadend = () => {
              setAvatar(reader.result as string);
          };
          reader.readAsDataURL(file);
      }
  };

  const getCategoryLabel = (slug: string) => {
    const cat = categories.find(c => c.slug === slug);
    return cat ? cat.label[language] : slug;
  };

  const filteredPosts = activeCategory === 'all' 
    ? posts 
    : posts.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen text-goth-text font-serif selection:bg-goth-lavender selection:text-goth-charcoal overflow-x-hidden">
      <Particles />
      
      <Header 
        language={language} 
        setLanguage={setLanguage}
        avatar={avatar}
        isAdmin={isAdmin}
        onLogin={() => setIsAdminModalOpen(true)}
        onLogout={handleAdminLogout}
        onAvatarChange={handleAvatarChange}
        soundProfile={soundProfile}
        setSoundProfile={setSoundProfile}
      />

      <Sidebar 
        categories={categories}
        activeCategory={activeCategory} 
        setActiveCategory={setActiveCategory} 
        language={language} 
        onAddCategory={handleAddCategory}
        onDeleteCategory={handleDeleteCategory}
        isAdmin={isAdmin}
      />

      {/* Mobile Category Filter Bar */}
      <div className="lg:hidden fixed top-20 left-0 w-full bg-goth-charcoal/95 border-b border-goth-border z-30 overflow-x-auto py-4 px-4 flex gap-4 custom-scrollbar backdrop-blur-sm">
        {categories.map(cat => (
            <button
                key={cat.id}
                onClick={() => { playClickSfx(); setActiveCategory(cat.slug); }}
                className={`whitespace-nowrap px-4 py-1 text-[10px] uppercase tracking-widest border transition-all rounded-sm ${
                    activeCategory === cat.slug 
                    ? 'bg-goth-teal/20 text-goth-lavender border-goth-lavender font-display' 
                    : 'border-goth-border text-goth-muted font-mono'
                }`}
            >
                {cat.label[language]}
            </button>
        ))}
      </div>

      <main className="lg:pl-64 pt-32 lg:pt-32 px-6 lg:px-16 pb-20 min-h-[80vh]">
        
        {/* Category Header (Digital/Goth Mix) */}
        <div className="mb-16 flex flex-col items-start border-l-2 border-goth-teal pl-6 py-2 relative">
             <h2 className="text-4xl md:text-5xl font-display text-white tracking-widest uppercase z-10">
                {categories.find(c => c.slug === activeCategory)?.label[language]}
             </h2>
             <div className="flex items-center gap-3 mt-2">
                <div className="w-8 h-[1px] bg-goth-lavender"></div>
                <p className="text-[10px] font-mono text-goth-teal tracking-[0.3em] uppercase">
                    ID: {activeCategory === 'all' ? 'ROOT' : activeCategory.toUpperCase()}
                </p>
             </div>
             {/* Faint Background Text */}
             <div className="absolute -top-6 -left-10 text-8xl font-display text-goth-teal opacity-5 pointer-events-none select-none">
                 {categories.find(c => c.slug === activeCategory)?.label[language]?.charAt(0)}
             </div>
        </div>

        {/* Grid Layout */}
        <div className="columns-1 md:columns-2 xl:columns-3 gap-8 mx-auto max-w-8xl space-y-8">
           {filteredPosts.length > 0 ? (
             filteredPosts.map(post => (
               <PostCard 
                    key={post.id} 
                    post={post} 
                    categoryLabel={getCategoryLabel(post.category)}
                    onClick={setSelectedPost} 
                    onDelete={() => handleDeletePost(post.id)}
                    isAdmin={isAdmin}
                />
             ))
           ) : (
             <div className="col-span-full flex flex-col items-center justify-center pt-20 text-goth-muted opacity-50">
                <div className="w-16 h-16 border border-dashed border-goth-muted flex items-center justify-center mb-4 rotate-45">
                    <span className="text-xl font-mono -rotate-45">NULL</span>
                </div>
                <p className="font-mono text-xs uppercase tracking-widest">{UI_LABELS.noPosts[language]}</p>
             </div>
           )}
        </div>

      </main>
      
      <div className="lg:pl-64">
          <Footer />
      </div>

      {/* FAB: Only visible if Admin */}
      <AnimatePresence>
        {isAdmin && (
            <motion.button 
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 45 }}
                exit={{ scale: 0, rotate: 180 }}
                onClick={() => { playClickSfx(); setIsUploadModalOpen(true); }}
                onMouseEnter={playHoverSfx}
                className="fixed bottom-10 right-10 w-14 h-14 bg-goth-charcoal border border-goth-lavender text-goth-lavender hover:bg-goth-lavender hover:text-goth-charcoal shadow-[0_0_20px_rgba(220,208,255,0.3)] flex items-center justify-center transition-all duration-300 z-40 group"
            >
                <Plus className="w-6 h-6 transition-transform duration-300 -rotate-45 group-hover:rotate-0" />
            </motion.button>
        )}
      </AnimatePresence>

      {/* Modals */}
      <UploadModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)} 
        onUpload={handleUpload}
        language={language}
        categories={categories}
      />

      {/* Admin Login Modal */}
      <AnimatePresence>
        {isAdminModalOpen && (
            <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
                <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                    onClick={() => setIsAdminModalOpen(false)}
                />
                <motion.div
                    initial={{ y: 20, opacity: 0 }} 
                    animate={{ y: 0, opacity: 1 }} 
                    exit={{ y: 20, opacity: 0 }}
                    className="relative w-full max-w-sm bg-goth-charcoal border border-goth-teal p-8 shadow-2xl"
                >
                    <div className="text-center mb-8">
                         <ShieldAlert className="w-6 h-6 text-goth-lavender mx-auto mb-2" />
                         <h2 className="text-lg font-mono text-white tracking-widest uppercase">{UI_LABELS.adminLogin[language]}</h2>
                    </div>

                    <form onSubmit={handleAdminLogin} className="space-y-6">
                         <div className="relative">
                            <input 
                                type="password"
                                autoFocus
                                value={adminInput}
                                onChange={(e) => setAdminInput(e.target.value)}
                                placeholder="••••••"
                                className={`w-full bg-goth-black/50 border border-goth-muted p-3 text-center text-lg tracking-[0.5em] text-white focus:outline-none font-mono transition-colors ${adminError ? 'border-red-500 text-red-500' : 'focus:border-goth-lavender'}`}
                            />
                         </div>
                         <button 
                            type="submit"
                            className="w-full py-2 bg-goth-teal/20 border border-goth-teal hover:bg-goth-teal hover:text-goth-black text-goth-teal font-mono text-xs tracking-widest transition-all uppercase"
                         >
                            {UI_LABELS.submit[language]}
                         </button>
                    </form>
                </motion.div>
            </div>
        )}
      </AnimatePresence>

      {/* Image Lightbox Modal (Fusion Style) */}
      <AnimatePresence>
        {selectedPost && (
            <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" onClick={() => setSelectedPost(null)}>
                <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-goth-black/95 backdrop-blur-xl"
                />
                <motion.div
                    initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.98, opacity: 0 }}
                    className="relative max-w-6xl w-full max-h-[90vh] flex flex-col md:flex-row bg-goth-charcoal border border-goth-border overflow-hidden shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button 
                        onClick={() => setSelectedPost(null)}
                        className="absolute top-4 right-4 z-50 text-white hover:text-goth-lavender"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="flex-1 bg-noise flex items-center justify-center p-8 relative">
                        {selectedPost.mediaType === MediaType.IMAGE ? (
                            <img src={selectedPost.mediaUrl} className="max-h-[60vh] md:max-h-[80vh] w-auto object-contain shadow-[0_0_50px_rgba(0,0,0,0.5)]" alt={selectedPost.title} />
                        ) : (
                            <video src={selectedPost.mediaUrl} controls className="max-h-[60vh] md:max-h-[80vh] w-full object-contain shadow-2xl" />
                        )}
                    </div>
                    
                    <div className="w-full md:w-96 p-8 flex flex-col border-l border-goth-border/50 bg-goth-panel/50 relative backdrop-blur-sm">
                         <div className="mb-6">
                             <div className="flex justify-between items-center mb-8 border-b border-goth-border pb-4">
                                <span className="text-[9px] text-goth-teal font-mono uppercase tracking-[0.2em] border border-goth-teal/30 px-2 py-1 rounded">
                                    {getCategoryLabel(selectedPost.category)}
                                </span>
                                {isAdmin && (
                                    <button 
                                        onClick={() => handleDeletePost(selectedPost.id)}
                                        className="text-goth-muted hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                )}
                             </div>
                            
                            <h2 className="font-display text-2xl text-white mb-4 leading-tight tracking-wide">{selectedPost.title}</h2>
                            
                            <p className="text-goth-text font-sans text-sm leading-loose opacity-80 font-light">
                                {selectedPost.description}
                            </p>
                         </div>
                         
                         <div className="mt-auto text-right">
                            <span className="text-[8px] font-mono text-goth-muted uppercase tracking-widest">
                                LOGGED: {new Date(selectedPost.createdAt).toLocaleDateString()}
                            </span>
                         </div>
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </div>
  );
}
