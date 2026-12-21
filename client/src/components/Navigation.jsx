import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Monitor, MapPin, PhoneCall, Mail, Clock3, Globe, Camera, Play, Menu, X, ChevronDown, MonitorCheck, Cpu, BatteryCharging, Keyboard, Fan, HardDrive, AppWindow, ShieldCheck, Laptop, CalendarCheck, Search } from 'lucide-react'

export const hardware = [
  ['Screen Replacement', MonitorCheck], ['Motherboard Repair', Cpu], ['Battery Replacement', BatteryCharging], ['Keyboard Repair', Keyboard], ['Hinge Repair', Monitor], ['Charging Port Repair', BatteryCharging], ['Cooling Fan Repair', Fan], ['SSD & RAM Upgrades', HardDrive]
]
export const software = ['Windows Installation','macOS Support','Virus Removal','Data Recovery','Software Installation','Driver Installation','Network Troubleshooting']
export const devices = ['Laptop Repair','Desktop Repair','MacBook Repair','All-in-One PC Repair','Gaming PC Repair']
export const brands = ['HP','Dell','Lenovo','Acer','ASUS','Apple','MSI','Samsung','Toshiba','Sony']
export const locations = ['Delhi','East Delhi','West Delhi','North Delhi','South Delhi','New Delhi','Noida','Greater Noida','Gurugram','Ghaziabad','Faridabad','Nehru Place']
export const slug = value => value.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')

export function TopBar(){return <div className="topbar"><div className="shell topbar-inner"><span><MapPin size={14}/>Delhi NCR</span><div className="topbar-links"><a href="tel:+919876543210"><PhoneCall size={14}/>+91 98765 43210</a><a href="mailto:hello@repairchacha.in"><Mail size={14}/>hello@repairchacha.in</a><span><Clock3 size={14}/>Mon–Sun: 8 AM–8 PM</span></div></div></div>}

export function MegaMenu(){return <div className="mega-menu"><div className="mega-grid"><div><h3>Hardware repairs</h3>{hardware.map(([name,Icon])=><Link key={name} to={`/services/${slug(name)}`}><span className="mini-icon"><Icon size={18}/></span>{name}</Link>)}</div><div><h3>Software services</h3>{software.map(name=><Link key={name} to={`/services/${slug(name)}`}><span className="mini-icon"><AppWindow size={18}/></span>{name}</Link>)}</div><div><h3>Device categories</h3>{devices.map(name=><Link key={name} to={`/services/${slug(name)}`}><span className="mini-icon"><Laptop size={18}/></span>{name}</Link>)}</div><div className="mega-promo"><img src="https://images.unsplash.com/photo-1588702547923-7093a6c3ba33?auto=format&fit=crop&w=500&q=85" alt="Repair technician providing doorstep computer service"/><div><ShieldCheck size={23}/><strong>Doorstep repair support</strong><p>Convenient diagnosis at your home or office.</p><Link to="/book" className="btn btn-accent">Book a Technician</Link></div></div></div></div>}

export function BrandDropdown(){return <div className="brand-menu"><div className="brand-menu-grid">{brands.map((brand)=><Link key={brand} to={`/brands/${slug(brand)}-laptop-repair`}><strong>{brand}</strong><span>Laptop repair</span></Link>)}</div></div>}

export function LocationDropdown(){const [query,setQuery]=useState('');const filtered=locations.filter(v=>v.toLowerCase().includes(query.toLowerCase()));return <div className="location-menu"><label><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search service location" aria-label="Search service location"/></label><div>{filtered.map(location=><Link key={location} to={`/locations/laptop-repair-in-${slug(location)}`}><MapPin size={16}/>{location}</Link>)}</div></div>}

export function Navbar(){
  const [open,setOpen]=useState(null)
  const [mobile,setMobile]=useState(false)
  const prefersReducedMotion=useReducedMotion()
  const navRef=useRef(null)
  const closeTimer=useRef(null)
  const clearCloseTimer=()=>{if(closeTimer.current){window.clearTimeout(closeTimer.current);closeTimer.current=null}}
  const closeMenu=()=>{clearCloseTimer();setOpen(null)}
  const scheduleClose=()=>{clearCloseTimer();closeTimer.current=window.setTimeout(()=>{setOpen(null);closeTimer.current=null},120)}
  const showMenu=name=>{clearCloseTimer();setOpen(name)}
  const toggleMenu=name=>{clearCloseTimer();setOpen(current=>current===name?null:name)}
  const activateMenu=name=>{if(window.matchMedia('(hover: none)').matches)toggleMenu(name);else showMenu(name)}
  useEffect(()=>{
    const onPointerDown=e=>{if(navRef.current&&!navRef.current.contains(e.target))closeMenu()}
    const onKeyDown=e=>{if(e.key==='Escape'){closeMenu();setMobile(false)}}
    document.addEventListener('pointerdown',onPointerDown)
    document.addEventListener('keydown',onKeyDown)
    return()=>{document.removeEventListener('pointerdown',onPointerDown);document.removeEventListener('keydown',onKeyDown);clearCloseTimer()}
  },[])
  const bindHover=name=>({onMouseEnter:()=>showMenu(name),onMouseLeave:scheduleClose,onFocus:()=>showMenu(name)})
  const trigger=(name,label,dropdown)=> <div className={`nav-item ${open===name?'is-open':''}`} {...bindHover(name)}>
    <button type="button" className={open===name?'active':''} onClick={()=>activateMenu(name)} aria-expanded={open===name} aria-haspopup="true">{label}<ChevronDown size={15}/></button>
    <AnimatePresence initial={false}>{open===name&&<motion.div className="nav-dropdown-panel" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:6}} transition={{duration:prefersReducedMotion?0:.18,ease:'easeOut'}} onMouseEnter={()=>showMenu(name)} onMouseLeave={scheduleClose}>{dropdown}</motion.div>}</AnimatePresence>
  </div>
  return <header className="navbar" ref={navRef} onMouseLeave={scheduleClose} onClick={e=>{if(e.target.closest('a'))closeMenu()}}>
    <div className="shell nav-inner">
      <Link className="brand" to="/" onClick={closeMenu}><span className="brand-mark"><Monitor size={25}/></span><span><strong>RepairChacha</strong><small>Computer Care</small></span></Link>
      <nav className="desktop-nav" aria-label="Primary navigation" onMouseEnter={clearCloseTimer}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        {trigger('services','Services',<MegaMenu/>)}
        {trigger('brands','Brands',<BrandDropdown/>)}
        {trigger('locations','Locations',<LocationDropdown/>)}
        <NavLink to="/pricing" onClick={closeMenu}>Pricing</NavLink>
        <NavLink to="/about" onClick={closeMenu}>About Us</NavLink>
        <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
      </nav>
      <Link className="btn btn-accent nav-book" to="/book" onClick={closeMenu}><CalendarCheck size={18}/>Book Now</Link>
      <button className="menu-button" onClick={()=>setMobile(true)} aria-label="Open menu"><Menu/></button>
    </div>
    <AnimatePresence>{mobile&&<MobileMenu close={()=>setMobile(false)}/>}</AnimatePresence>
  </header>
}

export function MobileMenu({close}){const [section,setSection]=useState('');return <motion.aside className="mobile-menu" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'tween',duration:.22}}><div className="mobile-menu-head"><Link className="brand" to="/" onClick={close}><span className="brand-mark"><Monitor size={22}/></span><strong>RepairChacha</strong></Link><button onClick={close} aria-label="Close menu"><X/></button></div><nav>{[['Home','/'],['About Us','/about'],['Pricing','/pricing'],['Contact','/contact']].map(([n,u])=><NavLink key={u} to={u} onClick={close}>{n}</NavLink>)}</nav><div className="mobile-accordion"><button onClick={()=>setSection(section==='services'?'':'services')}>Services<ChevronDown/></button>{section==='services'&&<div>{hardware.map(([n])=><Link key={n} to={`/services/${slug(n)}`} onClick={close}>{n}</Link>)}{software.map(n=><Link key={n} to={`/services/${slug(n)}`} onClick={close}>{n}</Link>)}</div>}</div><div className="mobile-accordion"><button onClick={()=>setSection(section==='brands'?'':'brands')}>Brands<ChevronDown/></button>{section==='brands'&&<div>{brands.map(n=><Link key={n} to={`/brands/${slug(n)}-laptop-repair`} onClick={close}>{n} Repair</Link>)}</div>}</div><div className="mobile-accordion"><button onClick={()=>setSection(section==='locations'?'':'locations')}>Locations<ChevronDown/></button>{section==='locations'&&<div>{locations.map(n=><Link key={n} to={`/locations/laptop-repair-in-${slug(n)}`} onClick={close}>{n}</Link>)}</div>}</div></motion.aside>}

export function Footer(){return <footer className="footer"><div className="shell footer-grid"><div><Link className="brand brand-light" to="/"><span className="brand-mark"><Monitor/></span><span><strong>RepairChacha</strong><small>Computer Care</small></span></Link><p>Professional doorstep computer and laptop repair support across Delhi NCR.</p></div><div><h3>Repair services</h3>{hardware.slice(0,6).map(([name])=><Link key={name} to={`/services/${slug(name)}`}>{name}</Link>)}</div><div><h3>Software</h3>{software.slice(0,6).map(name=><Link key={name} to={`/services/${slug(name)}`}>{name}</Link>)}</div><div><h3>Explore</h3><Link to="/about">About Us</Link><Link to="/pricing">Pricing</Link><Link to="/track">Track Booking</Link><Link to="/contact">Contact</Link><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} RepairChacha</span><span>Independent repair provider. Brand names belong to their respective owners.</span></div></footer>}

export function MobileBottomNav(){return <div className="mobile-bottom"><Link to="/"><Laptop size={20}/><span>Home</span></Link><Link to="/services"><Monitor size={20}/><span>Services</span></Link><Link className="book-tab" to="/book"><CalendarCheck size={21}/><span>Book Now</span></Link><Link to="/contact"><PhoneCall size={20}/><span>Contact</span></Link></div>}
