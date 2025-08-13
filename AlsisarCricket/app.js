  document.getElementById('view-grid').addEventListener('click', function() {
            document.getElementById('teams-container').classList.remove('grid-cols-1');
            document.getElementById('teams-container').classList.add('grid-cols-1', 'md:grid-cols-2', 'lg:grid-cols-4');
            this.classList.add('bg-blue-600', 'text-white');
            this.classList.remove('bg-gray-200', 'text-gray-700');
            document.getElementById('view-list').classList.add('bg-gray-200', 'text-gray-700');
            document.getElementById('view-list').classList.remove('bg-blue-600', 'text-white');
        });

        document.getElementById('view-list').addEventListener('click', function() {
            document.getElementById('teams-container').classList.remove('md:grid-cols-2', 'lg:grid-cols-4');
            document.getElementById('teams-container').classList.add('grid-cols-1');
            this.classList.add('bg-blue-600', 'text-white');
            this.classList.remove('bg-gray-200', 'text-gray-700');
            document.getElementById('view-grid').classList.add('bg-gray-200', 'text-gray-700');
            document.getElementById('view-grid').classList.remove('bg-blue-600', 'text-white');
        });

        // Tab functionality
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', function() {
                const teamCard = this.closest('.team-card');
                const tabName = this.getAttribute('data-tab');
                
                // Deactivate all tabs in this team card
                teamCard.querySelectorAll('.tab').forEach(t => {
                    t.classList.remove('active');
                });
                
                // Activate this tab
                this.classList.add('active');
                
                // Hide all tab contents in this team card
                teamCard.querySelectorAll('.tab-content').forEach(content => {
                    content.classList.add('hidden');
                });
                
                // Show the selected tab content
                teamCard.querySelector(`#${tabName}-tab`).classList.remove('hidden');
            });
        });

        // Mobile menu toggle (would need implementation)
        document.querySelector('header button').addEventListener('click', function() {
            // Implementation would show/hide mobile menu
            console.log('Mobile menu clicked');
        });