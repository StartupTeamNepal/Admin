import React from 'react';
import type { RouteObject } from 'react-router-dom';
// import { Outlet, Navigate } from 'react-router-dom';
import { LazyRoute } from '@/routes/LazyRoute';
import Menupage from '@/features/Menu/pages/Menupage';

const LazyCategories = React.lazy(
      ()=>import ('@/features/Menu/pages/Addmenupage')

)


export const MenuRoutes:RouteObject[]=[
    {
        path:'/menu',
        element: <Menupage />
    },
    {
       path:'/menu-add',
       element:(
        <LazyRoute>
            <LazyCategories/>
        </LazyRoute>
       )
    }
]