import type { RouteRecord } from 'vite-react-ssg';
import { Layout } from '@/components/Layout';
import { Home } from '@/pages/Home';
import { Events } from '@/pages/Events';
import { PostEvent } from '@/pages/PostEvent';
import { EventDetail } from '@/pages/EventDetail';

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, Component: Home },
      { path: 'events', Component: Events },
      { path: 'events/post', Component: PostEvent },
      { path: 'events/:id', Component: EventDetail },
    ],
  },
];
