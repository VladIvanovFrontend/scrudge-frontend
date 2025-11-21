import {useEffect} from 'react';
import AOS from 'aos';
import {Flex} from 'antd';

import {AOSSection} from '~/shared/ui/aos-section';
import {ExpertTestimonials} from '~/features/landing/ui/testimonials';
import {TeamAndInvestment} from '~/features/landing/ui/team-and-investment';
import {PricingSection} from '~/features/landing/ui/pricing';
import {PhilosophySection} from '~/features/landing/ui/phylosophy';
import {Overview} from '~/features/landing/ui/overview';
import {LandingFooter} from '~/features/landing/ui/footer';
import {IncomeDistributionChart} from '~/features/landing/ui/distribution-chart';

const Landing = () => {
    useEffect(() => {
        AOS.init({
            duration: 350,
            easing: 'ease-in-out',
            once: true,
        });
    }, []);

    return (
        <Flex
            vertical
            style={{
                width: '100%',
                padding: 16,
            }}
        >
            <AOSSection>
                <Overview />
            </AOSSection>

            <AOSSection delay={1} animation="fade-down">
                <IncomeDistributionChart />
            </AOSSection>

            <AOSSection delay={2}>
                <ExpertTestimonials />
            </AOSSection>

            <AOSSection delay={3}>
                <PhilosophySection />
            </AOSSection>

            <AOSSection delay={4} animation="fade-up-left">
                <PricingSection />
            </AOSSection>

            <AOSSection delay={5}>
                <TeamAndInvestment />
            </AOSSection>

            <AOSSection delay={6}>
                <LandingFooter />
            </AOSSection>
        </Flex>
    );
};

// eslint-disable-next-line import/no-default-export
export default Landing;
