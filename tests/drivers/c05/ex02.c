#include "../driver.h"

int	ft_iterative_power(int nb, int power);

/* pairs: nb power */
int	main(int argc, char **argv)
{
	INPUTS("2", "10", "3", "0", "0", "0", "5", "-1", "-2", "3", "7", "1");
	for (int i = 0; i + 1 < n_in; i += 2)
		printf("%d ^ %d = %d\n", atoi(in[i]), atoi(in[i + 1]), ft_iterative_power(atoi(in[i]), atoi(in[i + 1])));
	return (0);
}
