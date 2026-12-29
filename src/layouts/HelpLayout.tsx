import { Outlet } from "react-router-dom";
import HelpHeader from "@/components/help/HelpHeader";

import Footer from '@/components/Footer';

// Help keeps its own header and shares the site-wide policy footer.
const HelpLayout = () => (
  <>
    <HelpHeader />
    <Outlet />
    <Footer />
  </>
);

export default HelpLayout;
