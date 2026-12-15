import { useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ActivityFeed } from '@/components/group/ActivityFeed'
import { AskGroupDialog } from '@/components/group/AskGroupDialog'
import { IdeaCard } from '@/components/group/IdeaCard'
import { PeopleList } from '@/components/group/PeopleList'
import { PollCard } from '@/components/group/PollCard'
import { AppNav } from '@/components/layout/AppNav'
import { Kicker } from '@/components/ui/kicker'
import { IDEAS_BOARD, PEOPLE, TRIP } from '@/data/trip'
import { inView, reveal, rise } from '@/lib/motion'
import { pollsWithMyVotes, useGroup } from '@/store/group'
import NotFound from '@/pages/NotFound'

/** Resting tilt of each idea card, as in the reference. */
const TILTS = [-1.5, 1, -0.5, 1.4, -1, 0.8]

export default function Together() {
  const { id } = useParams()
  const customPolls = useGroup((s) => s.customPolls)
  const myVotes = useGroup((s) => s.myVotes)
  const polls = pollsWithMyVotes(customPolls, myVotes)

  if (id !== TRIP.id) return <NotFound />

  return (
    <div className="flex min-h-svh flex-col">
      <AppNav />
      <main className="mx-auto grid w-full max-w-[1320px] gap-8 px-5 pt-8 pb-16 md:px-10 md:pt-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
        <div className="flex min-w-0 flex-col gap-10">
          <motion.header variants={rise} initial="hidden" animate="show" className="flex flex-col gap-3">
            <Kicker>Together · {PEOPLE.length} friends</Kicker>
            <h1 className="text-d2">Decide it as a group</h1>
            <p className="max-w-[560px] text-[15.5px] text-ink-2">
              Votes, ideas and who’s doing what. Anything the group decides goes straight into the plan.
            </p>
          </motion.header>

          <section aria-labelledby="votes-h" className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="votes-h" className="text-h1">
                Votes
              </h2>
              <AskGroupDialog />
            </div>
            <AnimatePresence initial={false}>
              {polls.map((p) => (
                <PollCard key={p.id} poll={p} />
              ))}
            </AnimatePresence>
          </section>

          <motion.section
            aria-labelledby="ideas-h"
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            className="flex flex-col gap-5"
          >
            <div className="flex flex-col gap-1">
              <h2 id="ideas-h" className="text-h1">
                Ideas board
              </h2>
              <p className="text-[14.5px] text-ink-3">Things people found. Like them, or drop them into a day.</p>
            </div>
            <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
              {IDEAS_BOARD.map((idea, i) => (
                <li key={idea.id}>
                  <IdeaCard idea={idea} tilt={TILTS[i % TILTS.length]} />
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        <motion.aside
          variants={rise}
          initial="hidden"
          animate="show"
          custom={0.12}
          className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start"
          aria-label="The group"
        >
          <PeopleList />
          <ActivityFeed />
        </motion.aside>
      </main>
    </div>
  )
}
