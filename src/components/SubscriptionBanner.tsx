import CtaBanner from './CtaBanner';
import Button from './inputs/Button';

export default function SubscriptionBanner() {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <CtaBanner alignment="center">
        <h4 className="text-xl font-medium">Quer receber novidades?</h4>

        <p>
          Você pode se inscrever para receber atualizações bimestrais sobre
          nossas edições.
        </p>

        {/* TODO: Implement newsletter subscription */}
        <Button
          className="mt-4 text-xs md:text-base"
          variant="pink"
          onClick={() => {}}>
          Inscreva-se aqui
        </Button>
      </CtaBanner>
    </div>
  );
}
