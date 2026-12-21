import { Outlet } from "react-router-dom";
import NavbarHudBar from "@/components/navbars/NavbarHudBar";
import FooterFieldWordmark from "@/components/sections/footer/FooterFieldWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="earth" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudBar
          brand="Bigfoot Mowing"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "How It Works",
              href: "#process"
            },
            {
              name: "Service Area",
              href: "#metrics"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
          primaryButton={{
            text: "Call Now",
            href: "tel:+18709269342"
          }}
        />
      </header>
      <main className="flex-grow" data-particles="earth" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterFieldWordmark
          brand="Bigfoot Mowing"
          offices={[
            "Jonesboro, Arkansas",
            "Surrounding Areas"
          ]}
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Lawn Mowing",
                  href: "#services"
                },
                {
                  text: "Weed Eating",
                  href: "#services"
                },
                {
                  text: "Junk Removal & Hauling",
                  href: "#services"
                }
              ]
            },
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "How It Works",
                  href: "#process"
                },
                {
                  text: "Service Area",
                  href: "#metrics"
                },
                {
                  text: "Contact Us",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact Direct",
              links: [
                {
                  text: "Call +1 (870) 926-9342",
                  href: "tel:+18709269342"
                },
                {
                  text: "bigfootmowing72401@gmail.com",
                  href: "mailto:bigfootmowing72401@gmail.com"
                }
              ]
            }
          ]}
          copyright="© 2026 Bigfoot Mowing. Unofficial website concept — created for demonstration only."
          backToTop="Back to top"
          imageSrc="https://img.b2bpic.net/free-photo/view-robot-tending-maintaining-gardens_23-2151803992.jpg"
          imageAlt="Freshly cut residential lawn care in Jonesboro"
          ariaLabel="Bigfoot Mowing site footer"
        />
      </footer>
    </div>
  );
}
