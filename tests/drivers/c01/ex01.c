#include "../driver.h"

void	ft_ultimate_ft(int *********nbr);

int	main(void)
{
	int	n = 0;
	int	*p1 = &n, **p2 = &p1, ***p3 = &p2, ****p4 = &p3, *****p5 = &p4;
	int	******p6 = &p5, *******p7 = &p6, ********p8 = &p7;

	ft_ultimate_ft(&p8);
	printf("n = %d\n", n);
	return (0);
}
