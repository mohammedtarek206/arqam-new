'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaArrowRight, FaArrowLeft, FaRocket } from 'react-icons/fa';
import Link from 'next/link';
import CourseCard from './CourseCard';
import CourseCardMedia from './CourseCardMedia';
import { useLanguage } from '@/lib/LanguageContext';

const FeaturedCourses = () => {
    const [onlineCourses, setOnlineCourses] = useState<any[]>([]);
    const [offlineCourses, setOfflineCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'online' | 'offline'>('online');
    const { lang } = useLanguage();
    const isRtl = lang === 'ar';

    useEffect(() => {
        const fetchContent = async () => {
            try {
                // Parallel fetch — no sequential blocking
                const [coursesRes, trainingsRes] = await Promise.all([
                    fetch('/api/courses?type=Online'),
                    fetch('/api/trainings'),
                ]);
                if (coursesRes.ok) {
                    const data = await coursesRes.json();
                    setOnlineCourses(Array.isArray(data) ? data.slice(0, 8) : []);
                }
                if (trainingsRes.ok) {
                    const data = await trainingsRes.json();
                    setOfflineCourses(Array.isArray(data) ? data.slice(0, 8) : []);
                }
            } catch (error) {
                console.error('Error fetching courses:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchContent();
    }, []);

    if (loading) {
        return (
            <section className="py-24 bg-[#081629]">
                <div className="container mx-auto px-4">
                    <div className="h-8 w-72 bg-[#102C4E] rounded-xl animate-pulse mb-10" />
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="aspect-[4/3] rounded-[20px] bg-[#102C4E] animate-pulse" />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (onlineCourses.length === 0 && offlineCourses.length === 0) return null;

    const displayItems = tab === 'online' ? onlineCourses : offlineCourses;

    return (
        <section className="py-24 bg-[#081629] relative overflow-hidden border-t border-[#295B8E]/20">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-30"></div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-2 text-primary font-bold mb-3"
                        >
                            <FaRocket />
                            <span className="tracking-wider uppercase text-sm">
                                {isRtl ? 'استكشف إمكانياتك' : 'Unlock Your Potential'}
                            </span>
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-extrabold text-white mb-2 leading-tight"
                        >
                            {isRtl ? 'أحدث الكورسات التدريبية' : 'Featured Courses'}
                        </motion.h2>
                    </div>

                    <Link href={tab === 'online' ? '/courses' : '/training-courses'}>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-transparent text-primary border-2 border-primary px-8 py-3.5 rounded-full font-bold flex items-center gap-2 hover:bg-primary/10 transition-all shadow-sm group whitespace-nowrap"
                        >
                            {isRtl ? 'تصفح كل الكورسات' : 'Browse All Courses'}
                            <div className="transition-transform group-hover:translate-x-1 duration-300">
                                {isRtl ? <FaArrowLeft /> : <FaArrowRight />}
                            </div>
                        </motion.button>
                    </Link>
                </div>

                {/* Tabs */}
                <div className="flex gap-4 mb-10 overflow-x-auto pb-2 scrollbar-none snap-x">
                    <button
                        onClick={() => setTab('online')}
                        className={`px-8 py-2.5 rounded-2xl font-bold text-sm transition-all whitespace-nowrap shrink-0 snap-start ${tab === 'online'
                            ? 'bg-gradient-to-r from-primary-dark to-primary text-white shadow-lg shadow-primary/20'
                            : 'bg-[#102C4E] text-muted hover:text-white border border-[#295B8E]/50 hover:border-primary/50'
                            }`}
                    >
                        {isRtl ? 'أونلاين' : 'Online'}{onlineCourses.length > 0 ? ` (${onlineCourses.length})` : ''}
                    </button>
                    <button
                        onClick={() => setTab('offline')}
                        className={`px-8 py-2.5 rounded-2xl font-bold text-sm transition-all whitespace-nowrap shrink-0 snap-start ${tab === 'offline'
                            ? 'bg-gradient-to-r from-primary-dark to-primary text-white shadow-lg shadow-primary/20'
                            : 'bg-[#102C4E] text-muted hover:text-white border border-[#295B8E]/50 hover:border-primary/50'
                            }`}
                    >
                        {isRtl ? 'حضوري' : 'Offline'}{offlineCourses.length > 0 ? ` (${offlineCourses.length})` : ''}
                    </button>
                </div>

                {displayItems.length === 0 ? (
                    <p className="text-center text-slate-400 py-12 font-medium">
                        {isRtl ? 'لا توجد كورسات حالياً' : 'No courses available yet'}
                    </p>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {tab === 'online'
                            ? onlineCourses.map((course) => (
                                <CourseCard key={course._id} course={course} />
                            ))
                            : offlineCourses.map((training) => (
                                <Link key={training._id} href={`/training-courses/${training._id}`}>
                                    <div className="group flex flex-col h-full bg-[#102C4E] rounded-[20px] overflow-hidden border border-transparent shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300 cursor-pointer">
                                        <div className="relative aspect-[4/3] w-full bg-surface flex items-center justify-center overflow-hidden border-b border-[#295B8E]/20 group-hover:scale-105 transition-transform duration-300 p-2">
                                            <CourseCardMedia
                                                thumbnail={training.thumbnail}
                                                title={training.title}
                                                objectFit="contain"
                                                bgColor="bg-transparent"
                                                className="w-full h-full"
                                            />
                                        </div>
                                        <div className="p-3 flex flex-col flex-grow gap-2">
                                            <span className="text-[9px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-2 py-0.5 rounded-md w-fit">
                                                {isRtl ? 'حضوري / أوفلاين' : 'Offline'}
                                            </span>
                                            <h3 className="text-xs md:text-sm font-bold text-white line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                                                {training.title}
                                            </h3>
                                            {training.shortDescription && (
                                                <p className="text-[10px] text-muted line-clamp-2 leading-relaxed">
                                                    {training.shortDescription}
                                                </p>
                                            )}
                                            <div className="mt-auto pt-4 border-t border-[#295B8E]/30 flex items-center justify-between">
                                                <span className="font-extrabold text-sm md:text-base text-white">
                                                    {training.isFree ? (isRtl ? 'مجاني' : 'Free') : `${training.price ?? 0} EGP`}
                                                </span>
                                                <span className="text-primary group-hover:translate-x-1 group-hover:scale-110 transition-transform">
                                                    {isRtl ? <FaArrowLeft size={12} /> : <FaArrowRight size={12} />}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        }
                    </div>
                )}
            </div>
        </section>
    );
};

export default FeaturedCourses;
