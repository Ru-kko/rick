import styles from './css/PortalRoller.module.css';


export function ProtalRoller({className}: {className?: string}) {
  return <div className={`${className} overflow-visible`}>
    <img className={styles.image} src="portal.webp" alt="Loadding..." />
  </div>;
}