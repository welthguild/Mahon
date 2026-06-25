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
    name: 'Aether Nexus Labs',
    address: '100 Terminal Drive, Suite 404, Cyber City',
    website: 'https://aethernexus.io',
    fromAddress: 'Aether Labs <noreply@spacexhqvip.com>'
  },
  templates: {
    otp: {
      id: 'otp',
      name: 'OTP Verification Code',
      subject: 'Verify Your Authentication Request',
      description: 'Used to verify identity during secure sign-in operations.'
    },
    upgrade: {
      id: 'upgrade',
      name: 'Upgrade Pending Activation',
      subject: 'Your Premium Upgrade is Pending',
      description: 'Notifies users that their premium tier expansion is pending activation.'
    }
  }
};
