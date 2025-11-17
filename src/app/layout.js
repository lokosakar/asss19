import 'antd/dist/reset.css';
import './globals.css';

export const metadata = {
  title: 'Assignment 19 - Advanced Interactive Page',
  description: 'Modal, Tabs, Collapse, Notification, Message, Extras'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
