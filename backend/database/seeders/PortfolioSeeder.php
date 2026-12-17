<?php

namespace Database\Seeders;

use App\Enums\ProjectStatus;
use App\Models\Category;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use Illuminate\Database\Seeder;

class PortfolioSeeder extends Seeder
{
    /**
     * Seed the public portfolio data.
     */
    public function run(): void
    {
        // Seed the portfolio content only on a fresh database so container
        // restarts don't shift publish dates or reset edited rows.
        if (Project::query()->exists()) {
            return;
        }

        $this->seedCategoriesAndSkills();
        $this->seedProjects();
        $this->seedExperience();
    }

    /**
     * Seed skill categories and their skills.
     */
    private function seedCategoriesAndSkills(): void
    {
        $categories = [
            'wordpress' => [
                'name' => 'WordPress Development',
                'icon' => 'simple-icons:wordpress',
                'skills' => [
                    ['name' => 'Custom themes and plugins', 'icon' => 'lucide:puzzle'],
                    ['name' => 'WooCommerce', 'icon' => 'lucide:shopping-bag'],
                    ['name' => 'Maintenance and troubleshooting', 'icon' => 'lucide:wrench'],
                    ['name' => 'Caching and asset optimization', 'icon' => 'lucide:gauge'],
                ],
            ],
            'web-development' => [
                'name' => 'Web Application Development',
                'icon' => 'lucide:code',
                'skills' => [
                    ['name' => 'PHP and Laravel', 'icon' => 'simple-icons:php'],
                    ['name' => 'JavaScript and TypeScript', 'icon' => 'devicon:javascript'],
                    ['name' => 'Vue and Nuxt', 'icon' => 'devicon:vuejs'],
                    ['name' => 'HTML, CSS and Tailwind CSS', 'icon' => 'devicon:tailwindcss'],
                ],
            ],
            'infrastructure' => [
                'name' => 'Infrastructure & Maintenance',
                'icon' => 'lucide:server',
                'skills' => [
                    ['name' => 'Linux, cPanel and WHM', 'icon' => 'simple-icons:linux'],
                    ['name' => 'Nginx and Apache', 'icon' => 'devicon:nginx'],
                    ['name' => 'Migrations, DNS and SSL', 'icon' => 'lucide:arrow-left-right'],
                    ['name' => 'Backups and recovery', 'icon' => 'lucide:hard-drive'],
                ],
            ],
            'integrations' => [
                'name' => 'Databases & Integrations',
                'icon' => 'devicon:mysql',
                'skills' => [
                    ['name' => 'MySQL and MariaDB', 'icon' => 'devicon:mysql'],
                    ['name' => 'REST APIs', 'icon' => 'lucide:network'],
                    ['name' => 'Payment and shipping integrations', 'icon' => 'lucide:credit-card'],
                ],
            ],
            'workflow' => [
                'name' => 'Development Workflow',
                'icon' => 'devicon:git',
                'skills' => [
                    ['name' => 'Git and GitHub', 'icon' => 'devicon:git'],
                    ['name' => 'Composer and WP-CLI', 'icon' => 'lucide:square-terminal'],
                    ['name' => 'Docker, debugging and deployment', 'icon' => 'lucide:package-open'],
                ],
            ],
        ];

        $sort = 0;
        foreach ($categories as $slug => $data) {
            $category = Category::updateOrCreate(['slug' => $slug], [
                'name' => $data['name'],
                'icon' => $data['icon'],
                'sort_order' => $sort++,
            ]);

            // Keyed by sort_order so renamed skills update in place
            // instead of creating duplicates on a re-seed.
            foreach ($data['skills'] as $skillIndex => $skill) {
                Skill::updateOrCreate(
                    ['category_id' => $category->id, 'sort_order' => $skillIndex],
                    ['name' => $skill['name'], 'level' => null, 'icon' => $skill['icon']],
                );
            }
        }
    }

    /**
     * Seed the public portfolio projects.
     */
    private function seedProjects(): void
    {
        $projects = [
            [
                'title' => 'Port4u',
                'slug' => 'port4u',
                'summary' => 'A personal portfolio with a server-rendered Nuxt frontend and a Laravel contact API.',
                'description' => 'Nuxt renders the profile and case study from versioned content. The contact form sends JSON to a same-origin server route that forwards requests to Laravel. Laravel validates the submission, rate-limits requests and stores accepted messages in the database.',
                'thumbnail' => '/images/port4u-preview.webp',
                'github' => 'https://github.com/Codian99/Port4u',
                'live' => 'https://port4u.vercel.app/',
                'featured' => true,
                'technologies' => ['Nuxt', 'Vue', 'TypeScript', 'Tailwind CSS', 'Laravel'],
                'gallery' => [],
                'challenges' => ['Keep the portfolio readable when the backend is unavailable.', 'Preserve keyboard navigation and reduced-motion support alongside scroll-driven visuals.'],
                'features' => ['Server-rendered pages and project metadata', 'Native scroll effects with a reduced-motion layout', 'Contact validation, rate limiting and delivery feedback'],
            ],
        ];

        foreach ($projects as $index => $project) {
            Project::updateOrCreate(['slug' => $project['slug']], [
                'title' => $project['title'],
                'summary' => $project['summary'],
                'description' => $project['description'],
                'thumbnail_url' => $project['thumbnail'],
                'github_url' => $project['github'],
                'live_url' => $project['live'],
                'featured' => $project['featured'],
                'status' => ProjectStatus::Published,
                'sort_order' => $index,
                'technologies' => $project['technologies'],
                'gallery' => $project['gallery'],
                'challenges' => $project['challenges'],
                'features' => $project['features'],
                'published_at' => now(),
            ]);
        }
    }

    /**
     * Seed the professional experience timeline.
     */
    private function seedExperience(): void
    {
        $experiences = [
            [
                'role' => 'WordPress Developer',
                'company' => 'Pageone247',
                'company_url' => 'https://www.pageone247.com/',
                'location' => null,
                'type' => 'full-time',
                'description' => 'Develop custom WordPress themes and plugins and implement WooCommerce features. Handle site migrations, DNS and SSL configuration, and troubleshoot WordPress and hosting issues.',
                'technologies' => [],
                'start_date' => null,
                'end_date' => null,
                'current' => true,
                'sort_order' => 0,
            ],
        ];

        foreach ($experiences as $experience) {
            Experience::updateOrCreate(
                ['role' => $experience['role'], 'company' => $experience['company']],
                $experience,
            );
        }
    }
}
