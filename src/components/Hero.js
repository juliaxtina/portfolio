export function HeroBig() {
  return (
    <section className="py-32 px-6 lg:py-48">
      <div className="max-w-screen-xl mx-auto">
        {/* TÍTULO EM LARGURA TOTAL */}
        <h2 className="max-w-2xl mb-4 text-2xl font-semibold tracking-tight leading-tight md:text-3xl xl:text-4xl dark:text-gray-100">
          Brazilian Product Designer with 6 years of experience designing
            digital products and end-to-end user experiences.
        </h2>

        {/* BIO MENOR - Largura reduzida com max-w-md */}
        <div className="text-indigo-800 font-semibold md:text-base lg:text-xl dark:text-gray-100 font-title mt-4 mb-10 max-w-md">
          <p>
            
          </p>
        </div>

        {/* LINK */}
        <a
          href="/about"
          className="inline-flex items-center py-2.5 px-5 me-2 text-md font-medium text-white focus:outline-none bg-indigo-600 rounded-full hover:bg-indigo-800 focus:z-10 focus:ring-4 focus:ring-slate-200 dark:focus:ring-slate-700 dark:bg-indigo-600 dark:text-white dark:hover:text-white dark:hover:bg-indigo-800"
        >
          Get to know more about me
        </a>
      </div>
    </section>
  );
}




const Title = ({ title, description, image }) => (
  <>
    <div className="grid gap-2 max-w-screen-xl px-4 py-16 mx-auto lg:grid lg:grid-cols-3 lg:py-16 lg:px-6 lg:gap-24">
        <div className="col-span-2 mr-auto place-self-center">
    {title && (
      <div key={title} className="">
        <dt className="max-w-2xl my-6 text-4xl font-extrabold tracking-tight leading-tight md:text-5xl xl:text-6xl dark:text-gray-100 text-balance">
          {title}
        </dt>
        <dd className="max-w-2xl mb-6 mt-6 font-body text-gray-500 lg:mb-8 text-base lg:text-lg dark:text-gray-400 text-balance">
        {description}
        </dd>
      </div>
    )}
    </div>
    {image && (
      <div key={image} className="">
         <img class="mt-4 aspect-square w-3/4 rounded-full object-cover" src={image}/>
      </div>
    )}
    </div>
  </>
);


export const HeroSmall = ({ titles }) => (
  <>
    <section>
    
          {titles.map((item) => (
            <Title key={item.title} title={item.title} description={item.description}  image={item.image} />
          ))}
        
        
     
    </section>
  </>
);
