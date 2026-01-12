<script>
        function showSection(sectionId) {
            // Hide all sections
            const sections = document.querySelectorAll('.content-section');
            sections.forEach(s => s.classList.remove('active'));
            
            const landing = document.getElementById('landing-page');
            
            if (sectionId === 'landing-page') {
                landing.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                landing.classList.add('hidden');
                const activeSection = document.getElementById(sectionId);
                if (activeSection) {
                    activeSection.classList.add('active');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            }
        }
    </script>
