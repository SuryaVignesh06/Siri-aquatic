import { assetUrl } from './assets';
import { useRef } from 'react';
import { ArrowUpRight, MessageSquareQuote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteLang } from './i18n';
import './testimonials.css';

export interface TestimonialVideo { id: string; src: string; poster: string; name: string; context: string; captions?: string }
// Add only approved customer videos and identifying details.
export const testimonialVideos: TestimonialVideo[] = [1,2,3].map(index => ({id: 'testimonial-'+index, src: assetUrl('/videos/testimonial-'+index+'.mp4'), poster: assetUrl('/videos/testimonial-'+index+'.jpg'), name: 'Customer experience '+index, context: 'Siri Aquatic · Video testimonial'}));
export function Testimonials({page=false}:{page?:boolean}){
 const {lang}=useSiteLang(); const te=lang==='te'; const Heading=page?'h1':'h2';
 const players=useRef(new Map<string,HTMLVideoElement>());
 return <section className="testimonials-section" id="testimonials" aria-labelledby="testimonials-title">
  <div className="testimonials-intro"><span className="testimonials-kicker"><MessageSquareQuote size={18}/>{te?'రైతుల అనుభవాలు':'TESTIMONIALS'}</span>
  <Heading id="testimonials-title">{te?'చెరువు నుంచి. రైతుల మాటల్లో.':'From the pond. In their words.'}</Heading>
  <p>{te?'పరికరాల ఎంపిక నుంచి రోజువారీ చెరువు సంరక్షణ వరకు — ఆక్వా రైతుల అనుభవాలు.':'Conversations with aquaculture farmers about their equipment, pond care and everyday experience.'}</p></div>
  {testimonialVideos.length>0?<div className="testimonial-videos">{testimonialVideos.map((item,index)=><article className="testimonial-video-card" key={item.id}>
   <div className="testimonial-video-frame"><video ref={el=>{if(el)players.current.set(item.id,el);else players.current.delete(item.id)}} controls playsInline preload="metadata" poster={item.poster} aria-label={`${item.name} — ${item.context}`} onPlay={()=>players.current.forEach((player,id)=>{if(id!==item.id)player.pause()})}>
   <source src={item.src} type="video/mp4"/>{item.captions&&<track kind="captions" src={item.captions} srcLang="te" label="తెలుగు" default/>}{te?'మీ బ్రౌజర్ వీడియోను ప్లే చేయలేకపోతోంది.':'Your browser cannot play this video.'} <a href={item.src}>Download video</a></video></div>
   <div className="testimonial-video-caption"><span>{String(index+1).padStart(2,'0')}</span><div><h3>{item.name}</h3><p>{item.context}</p></div></div>
  </article>)}</div>:<div className="testimonials-invitation"><MessageSquareQuote size={38} strokeWidth={1.2}/><div><h3>{te?'మీ అనుభవాన్ని పంచుకోండి.':'Your experience matters.'}</h3><p>{te?'మీ చెరువు ప్రయాణాన్ని సిరి బృందంతో పంచుకోండి.':'Share your pond story with the Siri team.'}</p></div><Link to="/contact">{te?'మాతో మాట్లాడండి':'Talk to our team'}<ArrowUpRight size={20}/></Link></div>}
 </section>
}


