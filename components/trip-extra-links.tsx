'use client'

import { ArrowRight, CarFront, Compass, Plane, ShieldCheck, Wifi, type LucideIcon } from 'lucide-react'
import { useLocale } from '@/components/locale-provider'
import { buildPartnerHref, partnerConfigs, type PartnerId } from '@/lib/affiliate-links'
import type { TripBrief } from '@/lib/trip-brief'

const EXTRA_SUB_ID = 'extra'

const extraPartners: { id: PartnerId; Icon: LucideIcon }[] = [
  { id: 'klook', Icon: Compass },
  { id: 'kkday', Icon: Compass },
  { id: 'kiwitaxi', Icon: CarFront },
  { id: 'gettransfer', Icon: CarFront },
  { id: 'localrent', Icon: CarFront },
  { id: 'airalo', Icon: Wifi },
  { id: 'airhelp', Icon: ShieldCheck },
  { id: 'aviasales', Icon: Plane },
]

export function TripExtraLinks({ brief }: { brief: TripBrief }) {
  const { t } = useLocale()

  return (
    <section className="travel-essentials" id="travel-essentials" aria-labelledby="travel-essentials-heading">
      <div className="travel-essentials-heading"><div><span className="section-step">{t('TRAVEL EXTRAS')}</span><h3 id="travel-essentials-heading">{t('The little details, taken care of.')}</h3><p>{t('Useful options for before and during your trip.')}</p></div></div>
      <div className="travel-essentials-grid">
        {extraPartners.map(({ id, Icon }) => {
          const partner = partnerConfigs[id]
          return (
            <a
              className="travel-extra-link"
              key={id}
              href={buildPartnerHref(id, brief, EXTRA_SUB_ID)}
              target="_blank"
              rel="sponsored noopener"
            >
              <span className="travel-extra-icon">
                <Icon size={18} />
              </span>
              <span className="travel-extra-copy">
                <small>{t(partner.category)}</small>
                <strong>{partner.name}</strong>
                <span>{t(partner.description)}</span>
              </span>
              <ArrowRight size={15} />
            </a>
          )
        })}
      </div>
      <p className="travel-extras-note">{t('Partner links may be affiliate links. Check provider coverage, eligibility, prices and terms before purchase.')}</p>
    </section>
  )
}
