#include "../driver.h"

int	ft_sqrt(int nb);

int	main(int argc, char **argv)
{
	INPUTS("-4", "0", "1", "2", "4", "16", "17", "2147395600", "2147483647");
	for (int i = 0; i < n_in; i++)
	{
		int	n = atoi(in[i]);

		printf("sqrt(%d) = %d\n", n, ft_sqrt(n));
	}
	return (0);
}
