import type { FallbackProps } from 'react-error-boundary';

export default function PageError({ error }: FallbackProps) {
  return (
    <div>
      <title>Sorry, Page error occurred!</title>

      <div className="m-auto flex h-screen max-w-[400px] items-center justify-center">
        <div>{error.toString()}</div>

        <button className="rounded-md p-4" type="button">
          you xx
        </button>
      </div>
    </div>
  );
}
