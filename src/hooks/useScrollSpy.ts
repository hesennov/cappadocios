import { useEffect } from 'react';
import { useAppDispatch } from '../store/hooks';
import { setScrollPosition, setActiveSection, type SectionType } from '../store/uiSlice';

export const useScrollSpy = (sectionIds: SectionType[]) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      dispatch(setScrollPosition(scrollPos));

      let currentSection: SectionType = 'hero';
      
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          // Add a small offset (e.g., 200px) so it highlights before hitting the absolute top
          const offsetTop = element.offsetTop - 200;
          if (scrollPos >= offsetTop) {
            currentSection = id;
          }
        }
      }
      
      dispatch(setActiveSection(currentSection));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial check
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [dispatch, sectionIds]);
};
