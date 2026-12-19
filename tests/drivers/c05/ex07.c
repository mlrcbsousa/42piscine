#include "../driver.h"

int	ft_find_next_prime(int nb);

int	main(int argc, char **argv)
{
	INPUTS("-7", "0", "2", "4", "90", "7920", "2147483646");
	for (int i = 0; i < n_in; i++)
	{
		int	n = atoi(in[i]);

		printf("next_prime(%d) = %d\n", n, ft_find_next_prime(n));
	}
	return (0);
}
