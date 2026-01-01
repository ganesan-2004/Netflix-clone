import React from 'react'
import './Footer.css'
import youtube_icon from '../../assets/youtube_icon.png'
import twitter from '../../assets/twitter_icon.png'
import instagram_icon from '../../assets/instagram_icon.png'
import facebook from '../../assets/facebook_icon.png'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <img src={facebook} alt="" />
        <img src={instagram_icon} alt="" />
        <img src={twitter} alt="" />
        <img src={youtube_icon} alt="" />
      </div>
      <ul>
        <li>AudioDescription</li>
        <li>HelpCentre</li>
        <li>GiftCards</li>
        <li>MediaCentre</li>
        <li>InvestorsRelations</li>
        <li>Jobs</li>
        <li>Termsofuse</li>
        <li>Privacy</li>
        <li>LegalNotices</li>
        <li>CookiePreferences</li>
        <li>CorporateInformation</li>
        <li>ContactUs</li>
      </ul>
      <p className='copyright-text'>@ 1997-2023 Netflix, Inc</p>
    </div>
  )
}

export default Footer
