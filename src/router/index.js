import {createRouter, createWebHistory} from 'vue-router'
// import Home from '@/Views/Home.vue';
import Home from "@/views/Home.vue"
import About from '@/views/About.vue';
import ProjectDetail from '@/views/ProjectDetail.vue';
import NotFound from '@/views/NotFound.vue';
import Project from '@/views/project.vue';

const routes=[
    {
        path:"/",
        name:"home",
        component:Home
    },
    {
        path:"/about",
        name:"About",
        component:About
    },
    {
        path:"/projects",
        name:"Projects",
        component:Project
    },
    {
        path:"/project/:id",
        name:"ProjectDetail",
        component:ProjectDetail
    },
     {
        path:'/:pathMatch(.*)*',
        name:"NotFound",
        component:NotFound
    },
]



const router = createRouter({
    history: createWebHistory(),
    routes
    
})
export default router;


