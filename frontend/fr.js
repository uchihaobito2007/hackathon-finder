
        let hackathons = [
            { id: 1, title: "Smart India Hackathon (SIH)", organizer: "Govt. of India", dates: "Varies (Typically yearly)", mode: "In-Person", eligibility: "Students Only", description: "National-level hackathon to solve real-world problems.", link: "https://www.sih.gov.in/", femaleRequired: false },
            { id: 2, title: "The Great Bengaluru Hackathon", organizer: "The Great Indian Hackathon", dates: "TBA", mode: "In-Person", eligibility: "Open to All", description: "Multi-campus Bengaluru hackathon.", link: "https://www.thegreatindianhackathon.com/", femaleRequired: false },
            { id: 3, title: "Odoo x SPIT Hackathon 2025", organizer: "Odoo / SPIT", dates: "TBA", mode: "In-Person", eligibility: "Open to All", description: "Odoo developer hackathon.", link: "https://www.odoo.com/event/odoo-x-spit-hackathon-2025-8711/register", femaleRequired: false },
            { id: 4, title: "Goldman Sachs India Hackathon 2025", organizer: "Goldman Sachs", dates: "TBA", mode: "Online", eligibility: "Students Only", description: "Goldman Sachs India student hackathon.", link: "https://www.goldmansachs.com/careers/students/programs-and-internships/india/hackathon", femaleRequired: false },
            { id: 5, title: "DSCI Cybersecurity Hackathon 2025", organizer: "DSCI", dates: "TBA", mode: "In-Person/Online", eligibility: "Open to All", description: "Cybersecurity hackathon by DSCI.", link: "https://www.dsci.in/event/aiss-2025/hackathon.php", femaleRequired: false },
            { id: 6, title: "Flared Up: Hybrid Hackathon (Bengaluru)", organizer: "Rise In / Flare", dates: "Dec 5, 2025", mode: "Hybrid", eligibility: "Open to All", description: "Hybrid hackathon in Bangalore (Whitefield).", link: "https://www.risein.com/bootcamps/flared-up-hybrid-hackathon-bangalore", femaleRequired: false },
            { id: 7, title: "CODE RED 3.0", organizer: "BMS Institute of Technology & Management", dates: "Dec 5, 2025", mode: "In-Person", eligibility: "Students Only", description: "National-level hackathon hosted at BMSITM Bengaluru.", link: "https://unstop.com/hackathons/code-red-30-bms-institute-of-technology-and-management-bmsitm-bangalore-1581142", femaleRequired: false },
            { id: 8, title: "AnitaB.org India GHCI 25 Hackathon", organizer: "AnitaB.org", dates: "TBA", mode: "Online", eligibility: "Open to All", description: "Hackathon for GHCI event.", link: "https://mycareernet.in/mycareernet/contests/AnitaB-org-India-AnitaB-org-India-GHCI-25-Ha-252", femaleRequired: false }
        ];

        const grid = document.getElementById('hackathon-grid');
        const searchInput = document.getElementById('searchInput');
        const modeFilter = document.getElementById('modeFilter');
        const eligibilityFilter = document.getElementById('eligibilityFilter');
        const noResults = document.getElementById('no-results');

        const renderHackathons = (list) => {
            grid.innerHTML = '';
            if (list.length === 0) { noResults.classList.remove('hidden'); } else { noResults.classList.add('hidden'); }

            list.forEach(h => {
                const card = document.createElement('div');
                card.className = 'bg-gray-800 rounded-lg shadow-xl p-6 flex flex-col card-hover-effect';

                const modeColor = (h.mode === 'Online') ? 'bg-green-500' : (h.mode === 'In-Person' ? 'bg-blue-500' : 'bg-indigo-500');
                const eligibilityColor = (h.eligibility === 'Open to All') ? 'bg-purple-500' : 'bg-yellow-500';

                card.innerHTML = `
                    <div class="flex-grow">
                        <h3 class="text-xl font-bold text-white mb-2">${escapeHtml(h.title)}</h3>
                        <p class="text-indigo-300 font-semibold mb-3">${escapeHtml(h.organizer)}</p>

                        <div class="flex items-center text-sm text-gray-400 mb-4">
                            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                            <span>${escapeHtml(h.dates)}</span>
                        </div>

                        <div class="flex flex-wrap gap-2 mb-4">
                            <span class="text-xs font-semibold px-2.5 py-1 rounded-full text-white ${modeColor}">${escapeHtml(h.mode)}</span>
                            <span class="text-xs font-semibold px-2.5 py-1 rounded-full text-gray-800 ${eligibilityColor}">${escapeHtml(h.eligibility)}</span>
                            <span class="text-xs font-semibold px-2.5 py-1 rounded-full ${h.femaleRequired ? 'bg-pink-500 text-white' : 'bg-gray-600 text-white'}">${h.femaleRequired ? 'Requires female member' : 'No female requirement'}</span>
                        </div>

                        <p class="text-gray-300 text-sm">${escapeHtml(h.description)}</p>
                    </div>
                    <div class="mt-6">
                        ${h.link && h.link !== '#' ? `<a href="${h.link}" class="register-link w-full text-center block bg-indigo-500 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-600 transition duration-300">Register / View Details</a>` : `<button class="w-full text-center block bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg opacity-60 cursor-not-allowed" disabled>Details coming</button>`}
                    </div>
                `;

                grid.appendChild(card);

                const anchor = card.querySelector('.register-link');
                if (anchor) {
                    anchor.setAttribute('target', '_blank');
                    anchor.setAttribute('rel', 'noopener noreferrer');
                    anchor.addEventListener('click', (e) => {
                      
                        e.preventDefault();
                        try {
                            window.open(h.link, '_blank', 'noopener');
                        } catch (err) {
                          
                            window.location.href = h.link;
                        }
                    });
                }
            });
        };

        
        function escapeHtml(text) {
            if (text === null || text === undefined) return '';
            return String(text)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#039;');
        }

       
        const filterAndRender = () => {
            const searchTerm = (searchInput.value || '').trim().toLowerCase();
            const mode = modeFilter.value;
            const eligibility = eligibilityFilter.value;

            const filtered = hackathons.filter(h => {
                const titleMatch = h.title.toLowerCase().includes(searchTerm);
                const orgMatch = h.organizer.toLowerCase().includes(searchTerm);
                const modeMatch = mode === 'all' || h.mode === mode;
                const eligibilityMatch = eligibility === 'all' || h.eligibility === eligibility;
                return (titleMatch || orgMatch) && modeMatch && eligibilityMatch;
            });

            renderHackathons(filtered);
        };

        searchInput.addEventListener('input', filterAndRender);
        modeFilter.addEventListener('change', filterAndRender);
        eligibilityFilter.addEventListener('change', filterAndRender);

       
        document.addEventListener('DOMContentLoaded', () => filterAndRender());
    