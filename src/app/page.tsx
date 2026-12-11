import CalmSpace from '@/components/calm-space';
import Contacts from '@/components/contacts';
import Footer from '@/components/footer';
import { siteMetadata } from '@/hooks/useSiteMetadata';

const services = [
  [
    'sunrise',
    'Depression',
    'When your energy and motivation are low, even small tasks can feel daunting. We can start with what feels manageable and find ways back to things you used to enjoy.',
  ],
  [
    'wave',
    'Anxiety and panic',
    'I help with social anxiety, health anxiety, persistent worry, panic attacks, phobias and OCD. We can explore what triggers your anxiety and take small steps towards doing things you tend to avoid.',
  ],
  [
    'leaves',
    'Stress',
    'You might be sleeping poorly, feeling physically drained or losing patience more easily. We can look at the demands on your time and where more support or clearer boundaries might help.',
  ],
  [
    'hills',
    'Trauma and PTSD',
    'We can explore how experiences in childhood or adulthood affect your relationships and how you see yourself today. You decide what you feel ready to talk about.',
  ],
  [
    'moon',
    'Grief and loss',
    'There is no timetable for grief. Whether you have lost someone close, a pet or a role that mattered to you, we can talk about what you miss and what life looks like now.',
  ],
  [
    'birds',
    'Adolescents and young people',
    'I work with teenagers and young adults on school pressures, friendships and family relationships. We can also talk about difficult feelings, identity and the transition to adulthood.',
  ],
];

export default function IndexPage() {
  const { contactEmail } = siteMetadata;

  return (
    <>
      <main id='main'>
        <section className='intro'>
          <div className='container intro-layout'>
            <div className='welcome'>
              <p className='location'>Gold Coast, Queensland</p>
              <h1>
                Hi, I&rsquo;m <em>Rosemary.</em>
              </h1>
              <p>
                I&rsquo;m a registered psychologist with over 20 years of experience supporting
                children, adolescents and adults.
              </p>
              <p>
                I offer a quiet space to talk about what&rsquo;s happening in your life and work out
                where to go from here.
              </p>
              <a className='button' href='#contact'>
                Get in touch
                <svg
                  width='20'
                  height='20'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='1.5'
                  aria-hidden='true'>
                  <path d='M3 12h17m-7-7 7 7-7 7' />
                </svg>
              </a>
            </div>
            <div className='portrait-frame'>
              <img
                className='portrait'
                src='/images/profile-photo.jpg'
                width='682'
                height='1024'
                alt='Rosemary Jovanovic'
                fetchPriority='high'
              />
            </div>
          </div>
        </section>

        <section id='about' className='container section split'>
          <blockquote>
            You don&rsquo;t need to have the right words or know where to start.
          </blockquote>
          <div>
            <h2>My approach</h2>
            <p>
              In our first conversation, I&rsquo;ll listen without judgement. We can talk about what
              brought you here and what you&rsquo;d like to be different.
            </p>
            <p>
              I&rsquo;ve worked in private practice, as a school psychologist and as a high school
              teacher. That experience shapes the questions I ask about life at home, at school and
              at work.
            </p>
            <p>
              I draw on evidence-based therapies and explain how they might fit your circumstances.
              We can practise grounding techniques together so you have something to try when you
              feel overwhelmed.
            </p>
          </div>
        </section>

        <section id='services' className='container section'>
          <h2>How I can help</h2>
          <div className='services'>
            {services.map(([icon, title, description]) => (
              <div className='service' key={icon}>
                <svg width='72' height='64' aria-hidden='true'>
                  <use href={`/images/services.svg#${icon}`} />
                </svg>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id='ymhfa'>
          <div className='container section split'>
            <h2>Youth Mental Health First Aid courses</h2>
            <div>
              <p>
                As an accredited Youth Mental Health First Aid (YMHFA) instructor, I teach parents,
                teachers and others who live or work with young people. I love helping people find
                the words to start a difficult conversation.
              </p>
              <p>
                You&rsquo;ll learn to recognise early signs of distress, respond in a mental health
                crisis and help a young person find professional support.
              </p>
              <p>
                To arrange a course for your school, workplace or community group, email me for an
                outline and available dates.
              </p>
              <a
                className='text-link'
                href={`mailto:${contactEmail}?subject=YMHFA%20Course%20Booking%20Enquiry`}>
                Enquire about a course
              </a>
            </div>
          </div>
        </section>

        <CalmSpace />
        <Contacts />
      </main>
      <Footer />
    </>
  );
}
