"use client";

import { useState } from "react";
import {
  Avatar,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  useTheme,
} from "@mui/material";

import {
  IoMenuOutline as MenuIcon,
  IoMoonOutline as MoonIcon,
  IoSunnyOutline as SunIcon,
  IoLogoInstagram as Instagram,
} from "react-icons/io5";

import { FiUser } from "react-icons/fi";

import { useThemeContext } from "@/context/ThemeContext";
import Image from "next/image";
import logoLight from "../../../../public/assets/villasbyserene-dark.webp";
import logoDark from "../../../../public/assets/villasbyserene-light.webp";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

// ── Underline-hover nav link ──────────────────────────────────────
const NavLink = ({
  onClick,
  href,
  children,
}: {
  onClick?: () => void;
  href?: string;
  children: React.ReactNode;
}) => {
  const inner = (
    <button onClick={onClick} className="nav-link-item">
      {children}
    </button>
  );

  if (href)
    return (
      <Link href={href} style={{ color: "inherit", textDecoration: "none" }}>
        {inner}
      </Link>
    );

  return inner;
};

// ── Component ─────────────────────────────────────────────────────
const Navbar = () => {
  const { mode, toggleTheme } = useThemeContext();
  const [anchorElNav, setAnchorElNav] = useState<
    (EventTarget & HTMLButtonElement) | null
  >(null);
  const router = useRouter();
  const theme = useTheme();
  const pathname = usePathname();
  const isStaysPage = pathname.startsWith("/stays");

  const { user, loading: authLoading, login } = useAuth();

  const handleOpenNavMenu = (e: React.MouseEvent<HTMLButtonElement>) =>
    setAnchorElNav(e.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);

  const isLight = theme.palette.mode === "light";
  const bg = isLight ? "rgba(238,234,232,0.80)" : "rgba(65,64,66,0.86)";
  const textColor = theme.palette.text.primary;

  const AuthAvatar = ({ size = 32 }: { size?: number }) =>
    user ? (
      <IconButton
        onClick={() => router.push("/profile")}
        size="small"
        sx={{ p: 0 }}
      >
        <Avatar
          src={user.profile_image ?? undefined}
          alt={user.full_name}
          sx={{
            width: size,
            height: size,
            bgcolor: "primary.main",
            fontSize: size * 0.4,
            fontWeight: 700,
          }}
        >
          {!user.profile_image && user.full_name?.charAt(0).toUpperCase()}
        </Avatar>
      </IconButton>
    ) : (
      <Button
        size="small"
        variant="text"
        sx={{ color: textColor, p: 0 }}
        onClick={() =>
          login(globalThis.location.pathname + globalThis.location.search)
        }
      >
        Login
      </Button>
    );

  const pillStyle: React.CSSProperties = {
    borderRadius: "999px",
    background: bg,
    backdropFilter: "blur(3px)",
    // WebkitBackdropFilter: "blur(12px)",
    boxShadow: isLight
      ? "0 2px 20px rgba(0,0,0,0.09)"
      : "0 2px 20px rgba(0,0,0,0.35)",
    color: textColor,
    padding: "3px 24px",
    display: "flex",
    alignItems: "center",
  };

  return (
    <>
      <style>{`
        .nav-link-item {
          position: relative;
          cursor: pointer;
          font-size: 0.875rem;
          font-weight: 500;
          display: inline-block;
          padding: 2px 0;
        }
        .nav-link-item::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 50%;
          right: 50%;
          height: 1.5px;
          background: currentColor;
          transition: left 0.30s ease, right 0.30s ease;
        }
        .nav-link-item:hover::after { left: 0; right: 0; }

        .nav-auth-btn {
          position: relative;
          cursor: pointer;
          font-size: 0.875rem;
          font-weight: 500;
          background: none;
          border: none;
          padding: 2px 0;
          color: inherit;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .nav-auth-btn::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 50%;
          right: 50%;
          height: 1.5px;
          background: currentColor;
          transition: left 0.22s ease, right 0.22s ease;
        }
        .nav-auth-btn:hover::after { left: 0; right: 0; }
      `}</style>

      <header
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 1100,
          pointerEvents: "none", // let clicks pass through the gap around the pill
        }}
      >
        <div
          className="container"
          // className={isStaysPage ? "px-4" : "container"}
          style={{ paddingTop: 20, paddingBottom: 2 }}
        >
          {/* ── Desktop pill ── */}
          <div
            className="hidden! md:flex! justify-between items-center"
            style={{ ...pillStyle, pointerEvents: "auto" }}
          >
            {/* Left */}
            <div className="flex items-center justify-evenly gap-5 w-full">
              <NavLink>
                <Link href="/#destinations">Destinations</Link>
              </NavLink>
              <NavLink onClick={() => router.push("/our-story")}>
                About Us
              </NavLink>
              <NavLink onClick={() => router.push("/list")}>
                List Your Home
              </NavLink>
            </div>

            {/* Center — logo */}
            <div className="flex justify-center w-[65%]">
              <Link
                href="/"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyItems: "center",
                  // position: "absolute",
                  // left: "50%",
                  // transform: "translateX(-50%)",
                }}
              >
                <Image
                  className="w-44 transition-opacity"
                  alt="VillasBySerene: Your boutique getaway!"
                  src={isLight ? logoLight : logoDark}
                />
              </Link>
            </div>

            {/* Right */}
            <div className="flex items-center gap-5 justify-evenly w-full">
              <NavLink>
                <Link
                  href="https://www.instagram.com/villasbyserene/"
                  className="flex items-center gap-1"
                >
                  <Instagram size={18} />
                  <span>villasbyserene</span>
                </Link>
              </NavLink>

              {!authLoading &&
                (user ? (
                  // <NavLink>
                  // <button className="flex items-center gap-1">
                  <AuthAvatar size={32} />
                ) : (
                  // </button>
                  // {/* </NavLink> */}
                  <button
                    className="nav-auth-btn"
                    onClick={() =>
                      login(
                        globalThis.location.pathname +
                          globalThis.location.search,
                      )
                    }
                  >
                    <FiUser size={18} />
                    Login
                  </button>
                ))}

              <IconButton
                onClick={toggleTheme}
                size="small"
                sx={{ color: textColor, p: 0 }}
              >
                {mode === "light" ? (
                  <MoonIcon size={20} />
                ) : (
                  <SunIcon size={20} />
                )}
              </IconButton>
            </div>
          </div>

          {/* ── Mobile pill ── */}
          <div
            className="flex md:hidden! items-center justify-between"
            style={{
              ...pillStyle,
              padding: "10px 24px",
              pointerEvents: "auto",
              position: "relative",
            }}
          >
            {/* Hamburger — left */}
            <IconButton
              aria-label="open navigation"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              sx={{ color: textColor, p: 0 }}
            >
              <MenuIcon size={22} />
            </IconButton>

            {/* Logo — center (absolute) */}
            <Link
              href="/"
              style={{
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Image
                className="w-30 transition-opacity"
                alt="VillasBySerene"
                src={isLight ? logoLight : logoDark}
              />
            </Link>

            {/* Auth — right */}
            {!authLoading && <AuthAvatar size={30} />}
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <Menu
          id="menu-appbar"
          anchorEl={anchorElNav}
          anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
          keepMounted
          transformOrigin={{ vertical: "top", horizontal: "left" }}
          open={Boolean(anchorElNav)}
          onClose={handleCloseNavMenu}
          sx={{ display: { xs: "block", md: "none" }, zIndex: 1200 }}
        >
          <MenuItem
            onClick={() => {
              router.push("/list");
              handleCloseNavMenu();
            }}
          >
            Destinations
          </MenuItem>
          <MenuItem
            onClick={() => {
              router.push("/our-story");
              handleCloseNavMenu();
            }}
          >
            About Us
          </MenuItem>
          <MenuItem
            onClick={() => {
              router.push("/list");
              handleCloseNavMenu();
            }}
          >
            List Your Home
          </MenuItem>
          <MenuItem onClick={handleCloseNavMenu}>
            <Link
              href="https://www.instagram.com/villasbyserene/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <Typography className="flex items-center gap-1">
                <Instagram size={15} />
                <span>villasbyserene</span>
              </Typography>
            </Link>
          </MenuItem>
          {user && (
            <MenuItem
              onClick={() => {
                router.push("/profile");
                handleCloseNavMenu();
              }}
            >
              My Profile
            </MenuItem>
          )}
          <MenuItem
            onClick={() => {
              toggleTheme();
              handleCloseNavMenu();
            }}
          >
            {mode === "light" ? "Dark Mode" : "Light Mode"}
          </MenuItem>
        </Menu>
      </header>
    </>
  );
};

export default Navbar;
