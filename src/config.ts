/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Centralized Mail Delivery System Configuration
 * This file serves as the Single Source of Truth for design aesthetics,
 * theme variables, and email template configurations.
 * 
 * Consistent with instructions:
 * - Pure black backgrounds (#000000)
 * - Crisp text colors (#ffffff)
 * - Sharp corners (0px border radius)
 */
export const mailConfig = {
  theme: {
    backgroundColor: '#000000', // Pure black background
    textColor: '#ffffff',       // Crisp white text color
    mutedTextColor: '#a3a3a3',  // Muted text color for secondary info
    accentColor: '#ffffff',     // High contrast accent
    successColor: '#10b981',    // Success green
    errorColor: '#ef4444',      // Error red
    borderColor: '#262626',     // Dark gray border for grid lines
    borderRadius: '0px',        // Strict sharp corners as requested
    cardBackground: '#0a0a0a',  // Dark charcoal background for containers
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif'
  },
  company: {
    name: 'SpaceX VIP',
    address: 'SpaceX Rocket Road, Hawthorne, CA 90250',
    website: 'https://spacexhqvip.com',
    fromAddress: 'SpaceX VIP <noreply@spacexhqvip.com>'
  },
  templates: {
    otp: {
      id: 'otp',
      name: 'OTP Security Verification',
      subject: 'Your SpaceX Verification Code',
      description: 'Provides secure account authentication verification codes.'
    },
    upgrade: {
      id: 'upgrade',
      name: 'Membership Upgrade Processing',
      subject: 'Your Upgrade Is Being Processed',
      description: 'Notifies members that their premium tier expansion is being activated.'
    },
    vip_approval: {
      id: 'vip_approval',
      name: 'VIP Membership Approval',
      subject: 'Welcome to the VIP Program',
      description: 'Welcomes approved VIP members to the SpaceX priority circle.'
    },
    event_invite: {
      id: 'event_invite',
      name: 'Exclusive Event Invitation',
      subject: 'You’re Invited',
      description: 'Dispatches invitations to premium upcoming community events.'
    }
  }
};
