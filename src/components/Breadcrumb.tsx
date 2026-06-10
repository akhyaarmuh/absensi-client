import { Fragment } from 'react/jsx-runtime';

interface BreadcrumbProps {
  data: string[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ data }) => {
  return (
    <div className="flex items-center gap-2 text-xs text-slate-600 mb-4">
      {data.map((item, index) => (
        <Fragment key={item}>
          <span
            style={{
              color: index === data.length - 1 ? '#38bdf8' : undefined,
            }}
          >
            {item}
          </span>

          {index !== data.length - 1 && <span>/</span>}
        </Fragment>
      ))}
    </div>
  );
};

export default Breadcrumb;
