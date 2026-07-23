import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import type {
  Profile, Service, Project, Skill, Experience, Testimonial, BlogPost, GalleryItem,
} from './types';

function useAsync<T>(fetcher: () => Promise<T[]>) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetcher()
      .then((res) => { if (active) setData(res); })
      .catch((e: unknown) => { if (active) setError(e instanceof Error ? e.message : 'خطأ غير معروف'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return { data, loading, error };
}

export function useProfile() {
  const [data, setData] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    supabase.from('profile').select('*').limit(1).maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) { console.error(error); }
        setData(data as Profile | null);
        setLoading(false);
      });
    return () => { active = false; };
  }, []);
  return { data, loading };
}

export function useServices() {
  return useAsync<Service>(async () => {
    const { data, error } = await supabase.from('services').select('*').order('sort_order', { ascending: true });
    if (error) throw error;
    return data ?? [];
  });
}

export function useProjects() {
  return useAsync<Project>(async () => {
    const { data, error } = await supabase.from('projects').select('*').order('sort_order', { ascending: true });
    if (error) throw error;
    return data ?? [];
  });
}

export function useSkills() {
  return useAsync<Skill>(async () => {
    const { data, error } = await supabase.from('skills').select('*').order('sort_order', { ascending: true });
    if (error) throw error;
    return data ?? [];
  });
}

export function useExperiences() {
  return useAsync<Experience>(async () => {
    const { data, error } = await supabase.from('experiences').select('*').order('sort_order', { ascending: true });
    if (error) throw error;
    return data ?? [];
  });
}

export function useTestimonials() {
  return useAsync<Testimonial>(async () => {
    const { data, error } = await supabase.from('testimonials').select('*').order('sort_order', { ascending: true });
    if (error) throw error;
    return data ?? [];
  });
}

export function useBlogPosts() {
  return useAsync<BlogPost>(async () => {
    const { data, error } = await supabase.from('blog_posts').select('*').eq('published', true).order('sort_order', { ascending: true });
    if (error) throw error;
    return data ?? [];
  });
}

export function useGalleryItems() {
  return useAsync<GalleryItem>(async () => {
    const { data, error } = await supabase.from('gallery_items').select('*').order('sort_order', { ascending: true });
    if (error) throw error;
    return data ?? [];
  });
}
